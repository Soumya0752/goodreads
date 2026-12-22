.PHONY: build up down logs ps restart shell

DOCKER_ID = esampallysoumya123392
VERSION = v1
 
build:
	docker compose build
up:
	docker compose up -d --build
down:
	docker compose down
logs:
	docker compose logs -f backend
ps:
	docker compose ps
restart:
	docker compose restart backend
shell:
	docker compose exec backend bash
push:
	docker tag goodreads-backend $(DOCKER_ID)/goodreads-backend:$(VERSION)
	docker tag goodreads-frontend $(DOCKER_ID)/goodreads-frontend:$(VERSION)
	docker push $(DOCKER_ID)/goodreads-backend:$(VERSION)
	docker push $(DOCKER_ID)/goodreads-frontend:$(VERSION)