-include .env

# Makefile
SHELL := /bin/bash

define setup_env
    @if [ -z ${ENV} ]; \
	then\
		echo Warning: ENV isn\'t defined\; Can you specify it with one of the following values please? [local/prod];\
		env=""; \
		n=0; \
		while ! [[ $$env =~ ^(local|prod)$$ ]];  do \
			if [ $${n} -ge 1 ]; \
			then\
				echo Bad value! Please enter a value between those values: [local/prod];\
			fi;\
			read -p "Value: " env;\
            n=`expr $$n + 1`; \
        done; \
		if [ $$env == 'prod' ]; \
		then\
		    $(call set_hostname_config,$$env);\
			$(call set_database_config,$$env);\
		elif [ $$env == 'local' ]; \
		then\
			echo "Thanks good answer! Make sure to have well configured your devops/env-variables-files/stack-technique/$$env/.env.dist.$$env environment file to continue..Ready? (o|n)"; \
		fi;\
		echo "Thanks good answer! Make sure to have well configured your devops/env-variables-files/.env.dist.$$env environment file to continue..Ready? (o|n)"; \
		read -p "Value: " response; if [ $$response = "n" ]; then echo aborting; exit 1 ; fi; \
        echo "Lets move on to configure your environment"; \
		    if [ -f .env ]; \
			then\
				echo "The .env already exist";\
				echo "You can now type the command: make setup to configure and start your docker stack environment or make start if you have already installed docker and ufw";\
				exit 1;\
			else\
				echo "cp devops/env-variables-files/.env.dist.$$env .env";\
				sudo cp devops/env-variables-files/.env.dist.$$env .env;\
				echo "ln $(PWD)/.env  devops/env/$$env/.env";\
				sudo ln -s "$(PWD)/.env"  devops/env/$$env/.env;\
				if [ $$env == 'prod' ]; \
				then\
					echo "ln $(PWD)/devops/env-variables-files/.env.dist.elastdocker  devops/env/monitoring/elastdocker/.env";\
					sudo ln -s "$(PWD)/devops/env-variables-files/.env.dist.elastdocker"  devops/env/monitoring/elastdocker/.env;\
					echo "ln $(PWD)/devops/env-variables-files/.env.dist.dynatrace  devops/env/monitoring/dynatrace/.env";\
					sudo ln -s "$(PWD)/devops/env-variables-files/.env.dist.dynatrace"  devops/env/monitoring/dynatrace/.env;\
					echo "ln $(PWD)/devops/env-variables-files/.env.dist.grafana  devops/env/monitoring/grafana/.env";\
					sudo ln -s "$(PWD)/devops/env-variables-files/.env.dist.grafana"  devops/env/monitoring/grafana/.env;\
				fi;\
				if [ $$env == 'prod' ]; \
				then\
					echo "You can now type the command: make setup to configure your docker stack environment, sudo make configure-traefik-nginx-domain and make start or simply make start if you have already done this command: make setup(installed docker and ufw)";\
				elif [ $$env == 'local' ]; \
				then\
					echo "You can now type the command: make start to start traefik and the local MERN stack";\
				fi;\
			fi;\
	else\
		echo "ENV is already set up type make kill to destroy the env in order to newly make setup-env for creating a new ENV.";\
	fi
endef


define configure_traefik_domain
    if [ -n ${FORGE_BASE_URL} ]; \
	then\
	    if [ ! -f "devops/docker/conf/traefik/configurations/dynamic.yml" ]; \
		then\
			sed "s/{{ \.Env\.DOMAIN }}/${FORGE_BASE_URL}/g" devops/docker/conf/traefik/configurations/dynamic.yml.template > devops/docker/conf/traefik/configurations/dynamic.yml;\
			echo "Traefik configuration for ${FORGE_BASE_URL} well configured! Thank you!";\
	    else\
			echo "dynamic.yml file already exist"; \
		fi;\
	else\
	    echo Warning: FORGE_BASE_URL isn\'t defined;\
	fi
endef

define configure_nginx_domain
    if [ -n ${FORGE_BASE_URL} ]; \
	then\
	    if [ ! -f "devops/docker/conf/nginx/nginx-front.conf" ]; \
		then\
			sed -e "s/{{ \.Env\.DOMAIN }}/${FORGE_BASE_URL}/g" -e "s/{{ \.Env\.PROXY_PASS_DOMAIN }}/${BACKEND_URL}/g" devops/docker/conf/nginx/nginx-front.conf.template > devops/docker/conf/nginx/nginx-front.conf;\
			sed "s/{{ \.Env\.DOMAIN }}/${FORGE_BASE_URL}/g" devops/docker/conf/nginx/nginx-maintenance.conf.template > devops/docker/conf/nginx/nginx-maintenance.conf;\
			echo "Nginx configuration for ${FORGE_BASE_URL} well configured! Thank you!";\
	    else\
			echo "nginx-front.conf file already exist"; \
		fi;\
	else\
	    echo Warning: FORGE_BASE_URL isn\'t defined;\
	fi
endef


define build_front
	if [ ! -d "frontendweb/web-build" ]; \
	then\
		echo "Just a little time. I am building... the front react native. After this i will start the production docker stack";\
docker run --rm --workdir /app/frontendweb -v $(PWD):/app -e NODE_ENV=${NODE_ENV} -e FRONT_URL=${NGINX_FRONT_URL} -e GOOGLE_MAPS_API_KEY=${GOOGLE_MAPS_API_KEY} node:22 /bin/bash -c "yarn install; npm run build";\
	fi
endef

define build_front_from_make_target
     echo "Just a little time. I am building... the front react native. After this i will start the production docker stack";\
	  docker run --rm --workdir /app/frontendweb -v $(PWD):/app -e NODE_ENV=${NODE_ENV} -e FRONT_URL=${NGINX_FRONT_URL} -e GOOGLE_MAPS_API_KEY=${GOOGLE_MAPS_API_KEY} node:22 /bin/bash -c "yarn install; npm run build"
endef


define set_hostname_config
    domains=("socializ.us" "socializus.eu" "socializus.app" "socializus.io" "erasmusevents.com");\
	length=$${#domains[@]};\
	echo "Choose a configuration:";\
	i=0;\
	while [ $$i -lt $$length ]; do \
		echo "$$((i+1)). devRunMode=$$((i+1)) and imageServer=$$((i+1)) => $${domains[$$i]}";\
		i=$$((i+1));\
	done;\
	read -p "Enter your choice ($$((length-length+1))-$$length): " CONFIG_CHOICE;\
	echo "Thanks you have chosen the following config: devRunMode=$$CONFIG_CHOICE and imageServer=$$CONFIG_CHOICE => $${domains[$$CONFIG_CHOICE-1]}";\
	echo "Update the values in the hostName.js file";\
	sudo sed -i "s/devRunMode: .*,/devRunMode: $$CONFIG_CHOICE,/" frontendweb/hostName/hostName.js;\
	sudo sed -i "s/imageServer: .*,/imageServer: $$CONFIG_CHOICE,/" frontendweb/hostName/hostName.js;\
    echo "Values in hostName.js file updated successfully.";\
    echo "Update the value in the devops/env-variables-files files and sonar-project.properties";\
	domain=$${domains[$$CONFIG_CHOICE-1]};\
	sudo sed -i "s/^FORGE_BASE_URL=.*/FORGE_BASE_URL=$$domain/" devops/env-variables-files/.env.dist.$1;\
	sudo sed -i "s/^FORGE_BASE_URL=.*/FORGE_BASE_URL=$$domain/" devops/env-variables-files/.env.dist.grafana;\
	sudo sed -i "s/^FORGE_BASE_URL=.*/FORGE_BASE_URL=$$domain/" devops/env-variables-files/.env.dist.test;\
	echo "Values in devops/env-variables-files/.env.dist.$1, .env.dist.grafana and .env.dist.test files and sonar-project.properties updated successfully."
endef

define set_database_config
	read -s -p "Enter Mongo Admin password: " MONGO_ADMIN_PASSWORD;\
    read -s -p "Enter Mongo Dev for socializus_db password: " MONGO_DEV_PASSWORD;\
	sudo sed -i "s/^MONGO_DB_ADMIN_PASSWORD=.*/MONGO_DB_ADMIN_PASSWORD=$$MONGO_ADMIN_PASSWORD/" devops/env-variables-files/.env.dist.$1;\
    sudo sed -i "s/^MONGO_DB_CUSTOM_PASSWORD=.*/MONGO_DB_CUSTOM_PASSWORD=$$MONGO_DEV_PASSWORD/" devops/env-variables-files/.env.dist.$1;\
	echo "Values in devops/env-variables-files/.env.dist.$1 file updated successfully."
endef


define git_pull_repository
    sudo git checkout . ;\
    sudo git pull;\
	echo "Pulling GitHub repository to recover last development.."
endef


define kill_environment_global
    if [ ${ENV} == 'prod']; \
    then\
	    if [ -f devops/env/monitoring/elastdocker/.env ]; \
		then\
		    echo "rm devops/env/monitoring/elastdocker/.env";\
			sudo rm devops/env/monitoring/elastdocker/.env;\
		fi;\
        if [ -f devops/env/monitoring/dynatrace/.env ]; \
		then\
		    echo "rm devops/env/monitoring/dynatrace/.env";\
			sudo rm devops/env/monitoring/dynatrace/.env;\
		fi;\
		if [ -f devops/env/monitoring/grafana/.env ]; \
		then\
		    echo "rm devops/env/monitoring/grafana/.env";\
			sudo rm devops/env/monitoring/grafana/.env;\
		fi;\
		echo "rm devops/docker/conf/traefik/configurations/dynamic.yml && devops/docker/conf/nginx/nginx-front.conf && rm devops/docker/conf/nginx/nginx-maintenance.conf";\
		sudo rm devops/docker/conf/traefik/configurations/dynamic.yml && devops/docker/conf/nginx/nginx-front.conf && rm devops/docker/conf/nginx/nginx-maintenance.conf;\
	fi;\
	echo "sudo rm .env && sudo rm devops/env/$1/.env";\
	sudo sudo rm $(PWD)/.env && sudo rm $(PWD)/devops/env/$1/.env;\
	if [ -f devops/env/test/.env ]; \
	then\
		[ $(ENV) = "prod" ] && $(DOCKER_COMPOSE_SONARQUBE) kill && $(DOCKER_COMPOSE_SONARQUBE) down --volumes --remove-orphans; [ $(ENV) = "local" ] && $(DOCKER_COMPOSE_SONARQUBE_LOCAL) kill && $(DOCKER_COMPOSE_SONARQUBE_LOCAL) down --volumes --remove-orphans;\
		echo "rm devops/env/test/.env";\
		sudo rm devops/env/test/.env;\
	fi;\
	if [ -f devops/env/shared/.env ]; \
	then\
		echo "rm devops/env/shared/.env";\
		sudo rm devops/env/shared/.env;\
	fi
endef


OS_INFORMATION=$(shell uname -s)
ifneq (,$(findstring Linux,$(OS_INFORMATION)))
OS_NAME = linux
endif

ifneq (,$(findstring Darwin,$(OS_INFORMATION)))
OS_NAME = mac
endif

ifneq (,$(findstring CYGWIN,$(OS_INFORMATION)))
OS_NAME = win
endif

ifneq (,$(findstring MINGW,$(OS_INFORMATION)))
OS_NAME = win
endif

####################################################
            	## [ PROD ENV ] ##
####################################################

DOCKER_COMPOSE_FILES_MERN_PROD = -f devops/env/prod/docker-compose.traefik.yml -f devops/env/prod/docker-compose.mern.yml
DOCKER_COMPOSE_FILES_MERN_PROD_SWARM = -c devops/env/prod/docker-compose.traefik.swarm.yml -c devops/env/prod/docker-compose.mern.swarm.yml
DOCKER_COMPOSE_FILES_BACK-OFFICE = -f devops/env/prod/docker-compose.traefik.yml -f devops/env/prod/docker-compose.back-office.yml
DOCKER_COMPOSE_FILES_MAINTENANCE = -f devops/env/prod/docker-compose.traefik.yml -f devops/env/prod/docker-compose.maintenance.yml
DOCKER_COMPOSE_FILES_MONGODB_BACKUP = -f devops/env/prod/docker-compose.mongodb-backup.yml

DOCKER_COMPOSE_MERN_PROD = docker-compose ${DOCKER_COMPOSE_FILES_MERN_PROD}
DOCKER_COMPOSE_MERN_PROD_SWARM = docker stack deploy ${DOCKER_COMPOSE_FILES_MERN_PROD_SWARM}
EXEC_NGINX_PROD = $(DOCKER_COMPOSE_MERN_PROD) exec -T nginx-front
BUILD_PROD = $(DOCKER_COMPOSE_MERN_PROD)

DOCKER_COMPOSE_BACK-OFFICE = docker-compose ${DOCKER_COMPOSE_FILES_BACK-OFFICE}
DOCKER_COMPOSE_MAINTENANCE = docker-compose ${DOCKER_COMPOSE_FILES_MAINTENANCE}
DOCKER_COMPOSE_MONGODB_BACKUP = docker-compose ${DOCKER_COMPOSE_FILES_MONGODB_BACKUP}

EXEC_MONGODB_BACKUP_LIST_PROD = $(DOCKER_COMPOSE_MONGODB_BACKUP) exec mongo-backup ls /backup
EXEC_MONGODB_BACKUP_RESTORE_PROD = $(DOCKER_COMPOSE_MONGODB_BACKUP) exec mongo-backup /restore.sh

####################################################
            	## [ TESTING ENV ] ##
####################################################

DOCKER_COMPOSE_FILES_SONARQUBE = -f devops/env/prod/docker-compose.traefik.yml -f devops/env/test/docker-compose.sonarqube.yml
DOCKER_COMPOSE_SONARQUBE = docker-compose --env-file devops/env/test/.env ${DOCKER_COMPOSE_FILES_SONARQUBE}
DOCKER_COMPOSE_FILES_SONAR-SCANNER = -f devops/env/test/docker-compose.sonar-scanner.yml
DOCKER_COMPOSE_SONAR-SCANNER = docker-compose ${DOCKER_COMPOSE_FILES_SONAR-SCANNER}

####################################################

.env: devops/env-variables-files/.env.dist.${ENV} ## Check env variable is set correctly
	@if [ -f .env ]; \
	then\
		echo "The devops/env-variables-files/.env.dist.${ENV} file has changed. Please check your .env file (this message will not be displayed again).";\
		sudo touch .env;\
		#exit 1;\
	else\
		echo "cp devops/env-variables-files/.env.dist.${ENV} .env";\
		sudo cp devops/env-variables-files/.env.dist.${ENV} .env;\
		echo "ln -s $(PWD)/.env  devops/env/${ENV}";\
		sudo ln -s "$(PWD)/.env"  devops/env/${ENV};\
	fi

##
## Project
## -------
##

setup-env: ## Configuration of env variables
	$(call setup_env )

check-env: ## Check if env variable is set correctly
	@if [ -z ${ENV} ]; \
	then\
		echo "*Error* ENV variable is not set";\
		echo "*Error* Please set a ENV environment variable with dev, prod or local value";\
		echo "*Error* make setup-env or export ENV=dev, prod or local in console";\
		echo "Remenber that you need to have an environment set up to make use of make setup, start, build, console, stop, kill, reset";\
		exit 1;\
	else\
		echo "*Good* ENV variable is well set and positionned on ${ENV}";\
		echo "Remenber that you need to have an environment set up to make use of make setup, start, build, console, stop, kill, reset";\
	fi


setup: ## Install the environment tools and start the Docker Stack for the environment set up
setup: check-env .env install-docker install-ufw

start: check-env ## Start only the Docker MERN Stack for the environment set up
	@if [ ${ENV} == 'prod' ]; \
	then\
		$(call build_front);\
		$(DOCKER_COMPOSE_MERN_PROD) up -d;\
		sudo ufw-docker allow traefik;\
	elif [ ${ENV} == 'local' ]; \
	then\
	    echo "Start Traefik and the local MERN stack";\
		sudo bash devops/env/local/setup.sh -v v2 -s wsl;\
		sudo make -f devops/env/local/Makefile start-local-stack-react-express-mongo;\
	fi

start-swarm: check-env ## Start only the Docker Swarm MERN stack for the environment set up
	@if [ ${ENV} == 'prod' ]; \
	then\
		$(call build_front);\
		$(DOCKER_COMPOSE_MERN_PROD_SWARM) socializus-docker-swarm-stack;\
		sudo ufw-docker allow traefik;\
	elif [ ${ENV} == 'local' ]; \
	then\
	    echo "Start Traefik and the local MERN stack";\
		sudo make -f devops/env/local/Makefile start-local-stack-react-express-mongo-swarm;\
	fi

start-back-office: check-env ## Start only the Docker Back-Office Stack for the prod environment
	@if [ ${ENV} == 'prod' ]; \
	then\
	    $(DOCKER_COMPOSE_BACK-OFFICE) up -d;\
	else\
		echo "This is not the environment for back-office. You have to do it only on prod/preprod. Change your env setup to do it.";\
	fi

start-monitoring: check-env ## Start only the Docker Monitoring Stack for the prod environment
	@if [ ${ENV} == 'prod' ]; \
	then\
	    echo "bash devops/env/monitoring/grafana/setup.sh --start";\
		sudo bash devops/env/monitoring/grafana/setup.sh --start;\
	else\
		echo "This is not the environment for monitoring. You have to do it only on prod/preprod. Change your env setup to do it.";\
	fi

start-sonarqube: check-env ## Start only the Docker Sonarqube test Stack for the prod/local environment
	@if [ ${ENV} == 'prod' ]; \
	then\
		echo "ln $(PWD)/devops/env-variables-files/.env.dist.test  devops/env/test/.env";\
		sudo ln -s "$(PWD)/devops/env-variables-files/.env.dist.test"  devops/env/test/.env;\
		$(DOCKER_COMPOSE_SONARQUBE) up -d;\
		sudo ufw-docker allow traefik;\
	elif [ ${ENV} == 'local' ]; \
	then\
		echo "ln $(PWD)/devops/env-variables-files/.env.dist.test  devops/env/test/.env";\
		sudo ln -s "$(PWD)/devops/env-variables-files/.env.dist.test"  devops/env/test/.env;\
		echo "Start Traefik and the local Sonarqube server";\
		sudo bash devops/env/local/setup.sh -v v2 -s wsl;\
		sudo make -f devops/env/local/Makefile start-local-sonarqube-server;\
	fi

start-sonar-scanner: check-env ## Start the sonar-scanner command for the prod/local environment
	@if [ ${ENV} == 'prod' ]; \
	then\
		$(DOCKER_COMPOSE_SONAR-SCANNER) up -d;\
	elif [ ${ENV} == 'local' ]; \
	then\
		echo "Start the Sonar scanner in local";\
		sudo make -f devops/env/local/Makefile start-local-sonar-scanner;\
	fi


update-front: check-env ## Update only the frontend Stack following a git pull
	@if [ ${ENV} == 'prod' ]; \
	then\
	    echo "Env PROD. Rebuild only the frontend in progress...";\
		$(call build_front_from_make_target);\
		$(DOCKER_COMPOSE_MERN_PROD) up --no-deps -d nginx-front;\
		docker system prune -f;\
	elif [ ${ENV} == 'local' ]; \
	then\
        echo "Update of the local docker front stack in progress...";\
		sudo make -f devops/env/local/Makefile update-local-stack-react-express-mongo;\
	fi

update-back: check-env  ## Update only the backend Stack following a git pull
	@if [ ${ENV} == 'prod' ]; \
	then\
	    echo "Env PROD. Update of the prod backend docker container in progress...";\
		$(DOCKER_COMPOSE_MERN_PROD) up --no-deps -d back;\
		docker system prune -f;\
	elif [ ${ENV} == 'local' ]; \
	then\
	    echo "Update of the local docker react native stack in progress...";\
		sudo make -f devops/env/local/Makefile update-local-stack-react-express-mongo;\
	fi


update-front-back: check-env ## Update only the frontend and backend Stack following a git pull
	@if [ ${ENV} == 'prod' ]; \
	then\
	    echo "Env PROD. Rebuild of the frontend and update of the backend docker container in progress...";\
		$(call build_front_from_make_target);\
		$(DOCKER_COMPOSE_MERN_PROD) up --no-deps -d back;\
		$(DOCKER_COMPOSE_MERN_PROD) up --no-deps -d nginx-front;\
		docker system prune -f;\
	elif [ ${ENV} == 'local' ]; \
	then\
	    echo "Update of the local docker react native stack in progress...";\
		sudo make -f devops/env/local/Makefile update-local-stack-react-express-mongo;\
	fi



update-all-mern-stack: check-env ## Update all the MERN Stack following a git pull (Put maintenance mode, rebuild the front, update the rest of the docker stack, and stop maintenance mode)
	@if [ ${ENV} == 'prod' ]; \
	then\
	    echo "Env PROD. Put maintenance mode, rebuild the front, update the rest of the docker stack, and stop maintenance mode in progress...";\
	    $(DOCKER_COMPOSE_MERN_PROD) stop;\
		$(DOCKER_COMPOSE_MAINTENANCE) up -d;\
		sudo ufw-docker allow traefik;\
		$(call build_front_from_make_target);\
		docker builder prune -af;\
		$(DOCKER_COMPOSE_MERN_PROD) build --force-rm --no-cache;\
		$(DOCKER_COMPOSE_MAINTENANCE) kill;\
		$(DOCKER_COMPOSE_MERN_PROD) up -d;\
		docker builder prune -af;\
		sudo ufw-docker allow traefik;\
	elif [ ${ENV} == 'local' ]; \
	then\
	    echo "Update of the local docker react native stack in progress...";\
		sudo make -f devops/env/local/Makefile update-local-stack-react-express-mongo;\
	fi



update-back-office: check-env ## Update only the Back-Office Stack following a git pull
	@if [ ${ENV} == 'prod' ]; \
	then\
	    echo "Env PROD. Update the back-office stack in progress...";\
	    $(DOCKER_COMPOSE_BACK-OFFICE) stop;\
		docker builder prune -af;\
		$(DOCKER_COMPOSE_BACK-OFFICE) build --force-rm --no-cache;\
		$(DOCKER_COMPOSE_BACK-OFFICE) up -d;\
		docker builder prune -af;\
		docker system prune -f;\
	else\
		echo "This is not the environment for back-office. You have to do it only on prod/preprod. Change your env setup to do it.";\
	fi


kill: check-env ## Destroy all(MERN, Test, and Monitoring Stack) env. Delete containers, volume, env variables and .env file
	@if [ ${ENV} == 'prod' ]; \
	then\
		$(DOCKER_COMPOSE_MERN_PROD) kill;\
	    $(DOCKER_COMPOSE_MERN_PROD) down --volumes --remove-orphans;\
		$(call kill_environment_global,${ENV});\
	elif [ ${ENV} == 'local' ]; \
	then\
		sudo make -f devops/env/local/Makefile kill;\
		$(call kill_environment_global,${ENV});\
	fi;\



kill-back-office: check-env ## Destroy the Back-Office Stack. Delete containers, volume, env variables and .env file
	@if [ ${ENV} == 'prod' ]; \
	then\
	    echo "Destroy back-office stack in progress...";\
		$(DOCKER_COMPOSE_BACK-OFFICE) kill;\
		$(DOCKER_COMPOSE_BACK-OFFICE) down --volumes;\
	else\
		echo "This is not the environment for back-office. You have to do it only on prod/preprod. Change your env setup to do it.";\
	fi


kill-monitoring: check-env ## Destroy the Monitoring env. Delete containers, volume, env variables and .env file
	sudo bash devops/env/monitoring/grafana/setup.sh --kill

kill-sonarqube: check-env ## Destroy the Sonarqube env. Delete containers, volume, env variables and .env file
	@if [ ${ENV} == 'prod' ]; \
	then\
	    if [ -f devops/env/test/.env ]; \
		then\
		    echo "Destroy test stack in progress...";\
		    $(DOCKER_COMPOSE_SONARQUBE) kill;\
	        $(DOCKER_COMPOSE_SONARQUBE) down --volumes;\
			echo "rm devops/env/test/.env";\
			sudo rm devops/env/test/.env;\
		else\
			echo "Cannot kill env test. Environment has not been created yet. Create it with make start-sonarqube";\
		fi;\
	elif [ ${ENV} == 'local' ]; \
	then\
		echo "Destroy the local test stack in progress...";\
		sudo make -f devops/env/local/Makefile kill-sonarqube;\
	fi

reset: ## Stop and start a fresh install of the project
reset: check-env kill setup-env setup

stop: check-env ## Stop only the Docker MERN Stack for the environment set up
	@if [ ${ENV} == 'prod' ]; \
	then\
		$(DOCKER_COMPOSE_MERN_PROD) stop;\
	elif [ ${ENV} == 'local' ]; \
	then\
		sudo make -f devops/env/local/Makefile stop;\
	fi;\


stop-sonarqube: check-env ## Stop the Sonarqube prod server env. Stop only Sonarqube docker stack containers
	@if [ ${ENV} == 'prod' ]; \
	then\
	    if [ -f devops/env/test/.env ]; \
		then\
		    echo "Destroy test stack in progress...";\
		    $(DOCKER_COMPOSE_SONARQUBE) stop;\
		else\
			echo "Cannot stop env test. Environment has not been created yet. Create it with make start-sonarqube";\
		fi;\
	elif [ ${ENV} == 'local' ]; \
	then\
		echo "Destroy the local test stack in progress...";\
		sudo make -f devops/env/local/Makefile stop-sonarqube;\
	fi


build-front: ## Build front react native
	$(call build_front_from_make_target)

configure-traefik-nginx-domain: ## Configure Traefik Nginx domain
	$(call configure_traefik_domain)
	$(call configure_nginx_domain)


git-pull-and-set-hostname: ## Recover last development on git and ask for reset hostname.js values
	$(call git_pull_repository)
	$(call set_hostname_config,${ENV})

build: check-env ## Build project dependencies
	@if [ ${ENV} == 'prod' ]; \
	then\
		$(EXEC_REACT_PROD) yarn build;\
	elif [ ${ENV} == 'local' ]; \
	then\
		echo "Build local project";\
	fi;\

server-dev: ## Start the development server
server-dev: check-env start build
	$(EXEC_REACT_DEV) yarn start

build-test: ## Launch all tests defined
build-test: check-env start build
	$(EXEC_REACT_DEV) yarn test


start-backup-mongodb: check-env ## Start the mongodb back up service
	@if [ ${ENV} == 'prod' ]; \
	then\
		$(DOCKER_COMPOSE_MONGODB_BACKUP) up -d;\
	else\
		echo "This is not the environment to start the mongodb backup service";\
	fi

backup-mongodb-list: check-env ## List the mongodb back up
	@if [ ${ENV} == 'prod' ]; \
	then\
		$(EXEC_MONGODB_BACKUP_LIST_PROD);\
	else\
		echo "This is not the environment to start the mongodb backup service";\
	fi


ifeq (backup-mongodb-restore,$(firstword $(MAKECMDGOALS)))
  BACKUP_MONGODB_RESTORE_ARGS := $(wordlist 2,$(words $(MAKECMDGOALS)),$(MAKECMDGOALS))
  $(eval $(BACKUP_MONGODB_RESTORE_ARGS):;@:)
endif

backup-mongodb-restore: check-env ## Restore the mongodb database from a backup. Make backup-mongodb-list before to choose a backup to restore (e.g backup-mongodb-restore /backup/mongodb-2024.04.22.00.36.archive.gz)
	@if [ ${ENV} == 'prod' ]; \
	then\
		$(EXEC_MONGODB_BACKUP_RESTORE_PROD) $(BACKUP_MONGODB_RESTORE_ARGS);\
	else\
		echo "This is not the environment to start the mongodb backup service";\
	fi


backup: check-env ## Backup the entire docker start
	sudo bash devops/env/monitoring/grafana/setup.sh --backup

backup-list: check-env ## List all possible backup to restore
	sudo bash devops/env/monitoring/grafana/setup.sh --backup-list

ifeq (backup-restore,$(firstword $(MAKECMDGOALS)))
  BACKUP_RESTORE_ARGS := $(wordlist 2,$(words $(MAKECMDGOALS)),$(MAKECMDGOALS))
  $(eval $(BACKUP_RESTORE_ARGS):;@:)
endif

backup-restore: check-env ## Restore backup docker stack
	sudo bash devops/env/monitoring/grafana/setup.sh --backup-restore $(BACKUP_RESTORE_ARGS)


ifeq (allow-from-ip-ufw-mongodb-connection,$(firstword $(MAKECMDGOALS)))
  ALLOW_IP_ARGS := $(wordlist 2,$(words $(MAKECMDGOALS)),$(MAKECMDGOALS))
  $(eval $(ALLOW_IP_ARGS):;@:)
endif

allow-from-ip-ufw-mongodb-connection: check-env ## Allow ip to connect to mongodb on the server (e.g make allow-from-ip-ufw-mongodb-connection ip)
	sudo bash devops/env/monitoring/grafana/setup.sh --allow-mongodb-ip $(ALLOW_IP_ARGS)


ifeq (delete-allow-ip-ufw-for-mongodb-connection,$(firstword $(MAKECMDGOALS)))
  DELETE_IP_ARGS := $(wordlist 2,$(words $(MAKECMDGOALS)),$(MAKECMDGOALS))
  $(eval $(DELETE_IP_ARGS):;@:)
endif

delete-allow-ip-ufw-for-mongodb-connection: check-env ## Delete ip to connect to mongodb on the server (e.g make delete-allow-ip-ufw-for-mongodb-connection ip)
	sudo bash devops/env/monitoring/grafana/setup.sh --delete-mongodb-ip $(DELETE_IP_ARGS)


ifeq (console,$(firstword $(MAKECMDGOALS)))
  CONSOLE_ARGS := $(wordlist 2,$(words $(MAKECMDGOALS)),$(MAKECMDGOALS))
  $(eval $(CONSOLE_ARGS):;@:)
endif

console: check-env ## Open a console in the passed container for the MERN stack (e.g make console php)
	@if [ ${ENV} == 'prod' ]; \
	then\
		$(DOCKER_COMPOSE_MERN_PROD) exec $(CONSOLE_ARGS) sh;\
	elif [ ${ENV} == 'local' ]; \
	then\
		sudo make -f devops/env/local/Makefile console $(CONSOLE_ARGS);\
	fi;\

install-docker: ## Install docker et docker-compose
	sudo bash devops/script/install/install-docker.sh

install-ufw: ## Install and setup ufw firewall
	sudo bash devops/script/install/install-ufw.sh

create-react-app: ## Create React app with create-react-app
create-react-app: check-env start
	$(EXEC_REACT) yarn global add create-react-app && create-react-app app

.PHONY: check-env build setup kill reset start stop console create-react-app

.DEFAULT_GOAL := help
help:
	@grep -E '(^[a-zA-Z_-]+:.*?##.*$$)|(^##)' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "\033[36m%-30s\033[0m %s\n", $$1, $$2}' $(MAKEFILE_LIST) | sed -e 's/\[32m##/[33m/'
.PHONY: help

####################################################
## [ SECURITY MANAGEMENT ] ##
####################################################

# Cible pour configurer et appliquer la sécurité avec un domaine choisi
secure-config: check-env
	@echo "Running security configuration..."
		@read -p "Enter domain (e.g., socializ.us, socializus.io): " DOMAIN; \
		cd /var/www/2025-socializus/security-automation && python3 automate_security.py --domain $$DOMAIN 2>&1; \
		echo "Security applied for domain: $$DOMAIN"

# Cible pour vérifier les en-têtes de sécurité
check-security: check-env
	@echo "Checking security headers..."
		@read -p "Enter domain to check (e.g., socializ.us, socializus.io): " DOMAIN; \
		curl -I https://$$DOMAIN/ 2>&1

# Cible pour restaurer la configuration initiale
rollback-security: check-env
	@echo "Rolling back security configuration..."
		if [ -f /var/www/2025-socializus/devops/docker/conf/nginx/nginx-front.conf.bak_$(date +%F) ]; then \
			sudo cp /var/www/2025-socializus/devops/docker/conf/nginx/nginx-front.conf.bak_$(date +%F) /var/www/2025-socializus/devops/docker/conf/nginx/nginx-front.conf; \
			sudo docker restart socializus_nginx_front_web; \
			echo "Rollback completed."; \
		else \
			echo "No backup found for today."; \
		fi 2>&1

.PHONY: secure-config check-security rollback-security
