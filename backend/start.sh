#!/bin/bash

# Définir l'environnement (dev par défaut, peut être changé en test)
ENVIRONMENT=${1:-dev}

# Choix du fichier compose selon l'environnement
if [ "$ENVIRONMENT" = "test" ]; then
  COMPOSE_FILE="docker-compose.test.yml"
  export $(cat .env.test | xargs) # Charger les variables d'environnement pour les tests
else
  COMPOSE_FILE="docker-compose.yml"
  export $(cat .env | xargs) # Charger les variables d'environnement pour le développement
fi

# Activer Docker BuildKit pour une meilleure performance de construction
export DOCKER_BUILDKIT=1

# Lance les conteneurs Docker, en supprimant les conteneurs orphelins
docker-compose -f $COMPOSE_FILE up --remove-orphans -d

echo "En attente que les conteneurs Docker soient prêts..."
while [[ "$(docker-compose -f $COMPOSE_FILE ps -q | wc -l)" -lt 3 ]]; do
  sleep 1
done

# Une fois les conteneurs prêts, lancer les autres commandes selon l'environnement
if [ "$ENVIRONMENT" = "test" ]; then
  COMMAND="start:test"
elif [ "$ENVIRONMENT" = "dev" ]; then
  COMMAND="start:dev"
else
  COMMAND="start:prod"
fi

# Démarrer les microservices avec le bon script npm
pushd gateway/ && npm run $COMMAND & popd
#pushd gateway/ && npm run start:dev & popd
sleep 10 # Attendre pour s'assurer que le service gateway est démarré
pushd auth/ && npm run $COMMAND & popd
pushd booking/ && npm run $COMMAND & popd
#pushd booking/ && npm run start:dev & popd
pushd event/ && npm run $COMMAND & popd
#pushd event/ && npm run start:dev & popd
