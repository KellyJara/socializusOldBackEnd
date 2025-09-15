import os
import re

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as file:
        content = file.read()

    # Utilise regex pour trouver et éliminer ".ts" et ".tsx" des imports
    modified_content = re.sub(r'(import\s+.*from\s+["\'].*?)(\.ts)(["\'])', r'\1\3', content)
    modified_content = re.sub(r'(import\s+.*from\s+["\'].*?)(\.tsx)(["\'])', r'\1\3', modified_content)

    print(content)
    print(modified_content)

    # Écrit le contenu modifié de nouveau dans le fichier
    with open(filepath, 'w', encoding='utf-8') as file:
        file.write(modified_content)

def process_directory(directory):
    for root, _, files in os.walk(directory):
        for file in files:
            if file.endswith('.js') or file.endswith('.tsx') or file.endswith('.ts'):
                filepath = os.path.join(root, file)
                process_file(filepath)

# Chemin à traiter
directory_path = './frontend'
process_directory(directory_path)

print("Suppression des '.tsx' et '.ts' terminée")

