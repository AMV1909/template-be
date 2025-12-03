start:
	docker compose up -d --build

stop:
	docker compose down

redis-cli:
	docker exec -it redis redis-cli

restart:
	docker compose down
	docker compose up -d --build

clean:
	docker compose down -v
