package main

import (
	"database/sql"
	"log"
	"net/http"

	"github.com/gin-gonic/gin"
	_ "modernc.org/sqlite"

	"mini-kanban/internal/handlers"
	"mini-kanban/internal/repository"
	"mini-kanban/internal/routes"
)

func main() {
	db, err := sql.Open("sqlite", "./kanban.db")

	if err != nil {
		log.Fatal("Erro ao abrir banco:", err)
	}

	defer db.Close()

	if err := db.Ping(); err != nil {
		log.Fatal("Erro ao conectar ao banco:", err)
	}

	createTable(db)

	router := gin.Default()

	router.Use(corsMiddleware())

	taskRepository := repository.NewTaskRepository(db)

	taskHandler := handlers.NewTaskHandler(taskRepository)

	routes.SetupRoutes(router, taskHandler)

	log.Println("Servidor rodando em http://localhost:8080")

	if err := router.Run(":8080"); err != nil {
		log.Fatal("Erro ao iniciar servidor:", err)
	}
}

func createTable(db *sql.DB) {
	query := `
	CREATE TABLE IF NOT EXISTS tasks (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		title TEXT NOT NULL,
		description TEXT DEFAULT '',
		status TEXT NOT NULL DEFAULT 'todo',
		priority TEXT NOT NULL DEFAULT 'medium',
		created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
		updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
	);
	`

	_, err := db.Exec(query)

	if err != nil {
		log.Fatal("Erro ao criar tabela tasks:", err)
	}

	log.Println("Banco de dados conectado.")
}

func corsMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		c.Writer.Header().Set(
			"Access-Control-Allow-Origin",
			"http://localhost:5173",
		)

		c.Writer.Header().Set(
			"Access-Control-Allow-Methods",
			"GET, POST, PUT, DELETE, OPTIONS",
		)

		c.Writer.Header().Set(
			"Access-Control-Allow-Headers",
			"Content-Type, Authorization",
		)

		if c.Request.Method == http.MethodOptions {
			c.AbortWithStatus(http.StatusNoContent)
			return
		}

		c.Next()
	}
}