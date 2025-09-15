-include .env

export PROJECT_NAME
export BASE_DOMAIN
export APP_DOMAIN
export TRAEFIK_DOMAIN
export PORTAINER_DOMAIN
export LOG_LEVEL
export REVERSE_PROXY_HOST_IP
export REVERSE_PROXY_NETWORK
export DOCKER_CONTAINER_HOST
export COMPOSE_CONVERT_WINDOWS_PATHS
export CONFIG_TRAEFIK_FILENAME


####################################################
            ## [ LOCAL ENV TRAEFIK ] ##
####################################################

DOCKER_COMPOSE_TRAEFIK_V1 = docker-compose -f devops/env/local/docker-compose-v1.yml -f devops/env/local/docker-compose-portainer-v1.yml
DOCKER_COMPOSE_TRAEFIK_V1_WSL = docker-compose -f devops/env/local/docker-compose-v1-wsl.yml
DOCKER_COMPOSE_TRAEFIK_V2 = docker-compose -f devops/env/local/docker-compose-v2.yml
DOCKER_COMPOSE_TRAEFIK_V1_DNS = $(DOCKER_COMPOSE_TRAEFIK_V1_WSL) -f devops/env/local/docker-compose-dns.yml
DOCKER_COMPOSE_TRAEFIK_V2_DNS = $(DOCKER_COMPOSE_TRAEFIK_V2) -f devops/env/local/docker-compose-dns.yml

####################################################
              ## [ LOCAL ENV TEST] ##
####################################################

DOCKER_COMPOSE_FILES_SONARQUBE_LOCAL = -f devops/env/test/docker-compose.sonarqube.local.yml
DOCKER_COMPOSE_FILES_SONAR-SCANNER_LOCAL = -f devops/env/test/docker-compose.sonar-scanner.local.yml 

DOCKER_COMPOSE_SONARQUBE_LOCAL = docker-compose ${DOCKER_COMPOSE_FILES_SONARQUBE_LOCAL}
DOCKER_COMPOSE_SONAR-SCANNER_LOCAL = docker-compose ${DOCKER_COMPOSE_FILES_SONAR-SCANNER_LOCAL}

####################################################
            ## [ LOCAL ENV STACK TECHNIQUE ] ##
####################################################

DOCKER_COMPOSE_STACK_MERN_LOCAL = docker-compose -f devops/env/local/docker-compose.mern.yml
DOCKER_COMPOSE_STACK_MERN_LOCAL_SWARM = docker stack deploy -c devops/env/local/docker-compose.mern.swarm.yml

DOCKER_COMPOSE_STACK_GLOBAL = $(DOCKER_COMPOSE_TRAEFIK_V2) -f devops/env/local/docker-compose.local.yml -f devops/env/local/docker-compose-dns.yml
DOCKER_COMPOSE_STACK_GLOBAL_SWARM = $(DOCKER_COMPOSE_TRAEFIK_V2) -f devops/env/local/docker-compose.local.swarm.yml -f devops/env/local/docker-compose-dns.yml

####################################################################################
#########################  START TRAEFIK/PORTAINER COMMAND  ########################
####################################################################################

docker-network:      ## Create the docker network for local stack
docker-network:
	docker network create --driver bridge ${REVERSE_PROXY_NETWORK} || true

start-traefik-v-one-wsl:      ## Start traefik v1 with wsl containers
start-traefik-v-one-wsl: docker-network
	$(DOCKER_COMPOSE_TRAEFIK_V1_DNS) up -d --force-recreate --remove-orphans

start-traefik-v-two-wsl:      ## Start traefik v2 with wsl containers
start-traefik-v-two-wsl: docker-network
	$(DOCKER_COMPOSE_TRAEFIK_V2_DNS) up -d --force-recreate --remove-orphans

start-traefik-v-one-linux:      ## Start traefik v1 with linux containers
start-traefik-v-one-linux: docker-network
	$(DOCKER_COMPOSE_TRAEFIK_V1) up -d --force-recreate --remove-orphans

start-traefik-v-two-linux:      ## Start traefik v2 with linux containers
start-traefik-v-two-linux: docker-network
	$(DOCKER_COMPOSE_TRAEFIK_V2) up -d --force-recreate --remove-orphans

####################################################################################
###########################  START SONARQUBE COMMAND  ##############################
####################################################################################

start-local-sonarqube-server:      ## Start the local sonarqube docker stack 
start-local-sonarqube-server: docker-network
	$(DOCKER_COMPOSE_SONARQUBE_LOCAL) up -d 

start-local-sonar-scanner:      ## Start the local sonarqube docker stack 
start-local-sonar-scanner: docker-network
	$(DOCKER_COMPOSE_SONAR-SCANNER_LOCAL) up -d 

kill-sonarqube: check-env ## Destroy the Sonarqube local env. Delete containers, volume, env variables and .env file
	echo "Destroy test stack in progress...";\
	$(DOCKER_COMPOSE_SONARQUBE_LOCAL) kill;\
	$(DOCKER_COMPOSE_SONARQUBE_LOCAL) down --volumes;\
	echo "rm devops/env/test/.env";\
	sudo rm devops/env/test/.env

stop-sonarqube: check-env ## Stop the Sonarqube local server env. Stop only Sonarqube docker stack containers
	echo "Destroy test stack in progress...";\
	$(DOCKER_COMPOSE_SONARQUBE_LOCAL) stop

####################################################################################
##########################  START LOCAL STACK COMMAND  #############################
####################################################################################

start-local-stack-react-express-mongo:      ## Start the local socializus docker stack 
start-local-stack-react-express-mongo: docker-network
	$(DOCKER_COMPOSE_STACK_MERN_LOCAL) up -d 

start-local-stack-react-express-mongo-swarm:      ## Start the local socializus docker swarm stack
start-local-stack-react-express-mongo-swarm: docker-network
	$(DOCKER_COMPOSE_STACK_MERN_LOCAL_SWARM) socializus-docker-swarm-local-stack

####################################################################################
#########################  UPDATE LOCAL STACK COMMAND  #############################
####################################################################################

update-local-stack-react-express-mongo:    ## Update the local socializus docker stack 
	$(DOCKER_COMPOSE_STACK_MERN_LOCAL) stop
	$(DOCKER_COMPOSE_STACK_MERN_LOCAL) build --force-rm
	$(DOCKER_COMPOSE_STACK_MERN_LOCAL) up -d
	docker builder prune -af
	docker system prune -f	

update-local-stack-react-express-mongo-swarm:   ## Update the local socializus docker swarm stack 
	$(DOCKER_COMPOSE_STACK_MERN_LOCAL_SWARM) socializus-docker-swarm-local-stack
	
####################################################################################
#########################  STOP LOCAL STACK COMMAND  ###############################
####################################################################################	

stop: ## Stop only the docker stack for the environment set up
	$(DOCKER_COMPOSE_TRAEFIK_V2_DNS) stop
	$(DOCKER_COMPOSE_STACK_MERN_LOCAL) stop

stop-docker-swarm:  ## Stop only the docker swarm stack for the environment set up
	docker stack rm socializus-docker-swarm-local-stack

####################################################################################
#########################  KILL ALL LOCAL STACK COMMAND  ###########################
####################################################################################

kill: ## Destroy the env. Delete containers, volume, env variables and .env file
	$(DOCKER_COMPOSE_TRAEFIK_V2_DNS) kill
	$(DOCKER_COMPOSE_STACK_MERN_LOCAL)  kill
	$(DOCKER_COMPOSE_TRAEFIK_V2_DNS) down --volumes --remove-orphans
	$(DOCKER_COMPOSE_STACK_MERN_LOCAL)  down --volumes --remove-orphans
	docker volume prune 


console: ## Open a console in the passed container (e.g make console php)
	$(DOCKER_COMPOSE_STACK_MERN_LOCAL) exec $(CONSOLE_ARGS) sh	


.DEFAULT_GOAL := help
help:
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "\033[36m%-30s\033[0m %s\n", $$1, $$2}' $(MAKEFILE_LIST)
.PHONY: help
