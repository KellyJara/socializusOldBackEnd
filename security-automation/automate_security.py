import subprocess
import os
import tempfile
import time
import argparse

def run_with_retry(command, max_retries=3, delay=5):
    for attempt in range(max_retries):
        try:
            print(f"Exécution commande : {command}")
            result = subprocess.run(command, shell=True, text=True, capture_output=True)
            if result.returncode == 0:
                return result
            print(f"Tentative {attempt + 1} échouée : {result.stderr.strip()}")
        except Exception as e:
            print(f"Erreur inattendue : {e}")
        if attempt < max_retries - 1:
            print(f"Attente {delay} secondes avant réessai...")
            time.sleep(delay)
    return result

def apply_nginx_security(domain):
    config_file = "/var/www/2025-socializus/devops/docker/conf/nginx/nginx-front.conf"  # Chemin fixe pour tous les sites
    backup_suffix = time.strftime("%Y-%m-%d_%H-%M-%S")

    # Vérification de l'existence du fichier de configuration
    if not os.path.isfile(config_file):
        print(f"❌ Fichier config nginx introuvable : {config_file}")
        return

    # Sauvegarde de la configuration
    backup_file = f"{config_file}.bak_{backup_suffix}"
    subprocess.run(f"sudo cp {config_file} {backup_file}", shell=True, check=True)
    print(f"✅ Sauvegarde créée : {backup_file}")

    # Fonction pour ajouter un en-tête s'il est absent
    def add_header_if_missing(file, header):
        if not any(header in line for line in open(file, 'r').readlines()):
            with open(file, 'a') as f:
                f.write(f"    {header}\n")
                print(f"✅ Ajout de l'en-tête : {header}")

    # Ajout des en-têtes de sécurité avec domaine dynamique
    add_header_if_missing(config_file, "add_header X-Content-Type-Options nosniff;")
    add_header_if_missing(config_file, "add_header X-Frame-Options SAMEORIGIN;")
    add_header_if_missing(config_file, "add_header X-XSS-Protection \"1; mode=block\";")
    add_header_if_missing(config_file, "add_header Strict-Transport-Security \"max-age=31536000; includeSubDomains\" always;")
    add_header_if_missing(config_file, "add_header Referrer-Policy no-referrer;")
    add_header_if_missing(config_file, "add_header Permissions-Policy \"geolocation=(), microphone=(), camera=()\";")

    # CSP dynamique en fonction du domaine
    csp = f"add_header Content-Security-Policy \"default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.jsdelivr.net https://ajax.googleapis.com https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: https://images.{domain} https://cdn.example.com; font-src 'self' https://fonts.gstatic.com; connect-src 'self' https://backend.{domain}; frame-ancestors 'self'; base-uri 'self'; form-action 'self';\" always;"
    add_header_if_missing(config_file, csp)

    # Test de la configuration Nginx
    print("🔄 Test de la configuration nginx dans le conteneur")
    result_test = run_with_retry("docker exec socializus_nginx_front_web nginx -t")
    if result_test.returncode != 0:
        print(f"❌ Test de configuration échoué : {result_test.stderr.strip()}")
        return

    # Redémarrage du conteneur Nginx
    print("🔄 Redémarrage du conteneur nginx")
    result_restart = run_with_retry("docker restart socializus_nginx_front_web")
    if result_restart.returncode != 0:
        print(f"❌ Redémarrage échoué : {result_restart.stderr.strip()}")
    else:
        print(f"✅ Headers de sécurité appliqués pour {domain} et conteneur nginx redémarré.")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Appliquer les en-têtes de sécurité à un domaine spécifique.")
    parser.add_argument("--domain", type=str, required=True, help="Domaine cible (ex. socializ.us, socializus.io)")
    args = parser.parse_args()

    apply_nginx_security(args.domain)