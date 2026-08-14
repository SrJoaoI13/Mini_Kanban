package routes

import (
	"github.com/gin-gonic/gin"

	"mini-kanban/internal/handlers"
)

func SetupRoutes(
	router *gin.Engine,
	taskHandler *handlers.TaskHandler,
) {
	api := router.Group("/api")

	{
		tasks := api.Group("/tasks")

		{
			tasks.GET("", taskHandler.GetTasks)
			tasks.GET("/:id", taskHandler.GetTask)
			tasks.POST("", taskHandler.CreateTask)
			tasks.PUT("/:id", taskHandler.UpdateTask)
			tasks.DELETE("/:id", taskHandler.DeleteTask)
		}
	}
}