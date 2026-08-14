package handlers

import (
	"database/sql"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"

	"mini-kanban/internal/models"
	"mini-kanban/internal/repository"
)

type TaskHandler struct {
	Repository *repository.TaskRepository
}

func NewTaskHandler(repo *repository.TaskRepository) *TaskHandler {
	return &TaskHandler{
		Repository: repo,
	}
}

func (h *TaskHandler) GetTasks(c *gin.Context) {
	tasks, err := h.Repository.FindAll()

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Erro ao buscar tarefas",
		})
		return
	}

	c.JSON(http.StatusOK, tasks)
}

func (h *TaskHandler) GetTask(c *gin.Context) {
	id, err := strconv.Atoi(c.Param("id"))

	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "ID inválido",
		})
		return
	}

	task, err := h.Repository.FindByID(id)

	if err != nil {
		if err == sql.ErrNoRows {
			c.JSON(http.StatusNotFound, gin.H{
				"error": "Tarefa não encontrada",
			})
			return
		}

		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Erro ao buscar tarefa",
		})
		return
	}

	c.JSON(http.StatusOK, task)
}

func (h *TaskHandler) CreateTask(c *gin.Context) {
	var input models.CreateTaskInput

	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Dados inválidos",
			"details": err.Error(),
		})
		return
	}

	if input.Status == "" {
		input.Status = "todo"
	}

	if input.Priority == "" {
		input.Priority = "medium"
	}

	task, err := h.Repository.Create(input)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Erro ao criar tarefa",
		})
		return
	}

	c.JSON(http.StatusCreated, task)
}

func (h *TaskHandler) UpdateTask(c *gin.Context) {
	id, err := strconv.Atoi(c.Param("id"))

	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "ID inválido",
		})
		return
	}

	var input models.UpdateTaskInput

	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Dados inválidos",
			"details": err.Error(),
		})
		return
	}

	task, err := h.Repository.FindByID(id)
	if err != nil {
		if err == sql.ErrNoRows {
			c.JSON(http.StatusNotFound, gin.H{
				"error": "Tarefa não encontrada",
			})
			return
		}

		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Erro ao buscar tarefa",
		})
		return
	}

	if input.Title == "" {
		input.Title = task.Title
	}

	if input.Status == "" {
		input.Status = task.Status
	}

	if input.Priority == "" {
		input.Priority = task.Priority
	}

	if input.Description == "" && task.Description != "" {
		input.Description = task.Description
	}

	task, err = h.Repository.Update(id, input)

	if err != nil {
		if err == sql.ErrNoRows {
			c.JSON(http.StatusNotFound, gin.H{
				"error": "Tarefa não encontrada",
			})
			return
		}

		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Erro ao atualizar tarefa",
		})
		return
	}

	c.JSON(http.StatusOK, task)
}

func (h *TaskHandler) DeleteTask(c *gin.Context) {
	id, err := strconv.Atoi(c.Param("id"))

	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "ID inválido",
		})
		return
	}

	err = h.Repository.Delete(id)

	if err != nil && err != sql.ErrNoRows {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Erro ao excluir tarefa",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Tarefa excluída com sucesso",
	})
}