package repository

import (
	"database/sql"
	"errors"

	"mini-kanban/internal/models"
)

type TaskRepository struct {
	DB *sql.DB
}

func NewTaskRepository(db *sql.DB) *TaskRepository {
	return &TaskRepository{
		DB: db,
	}
}

func (r *TaskRepository) Create(task models.CreateTaskInput) (*models.Task, error) {
	query := `
		INSERT INTO tasks (
			title,
			description,
			status,
			priority
		)
		VALUES (?, ?, ?, ?)
	`

	result, err := r.DB.Exec(
		query,
		task.Title,
		task.Description,
		task.Status,
		task.Priority,
	)

	if err != nil {
		return nil, err
	}

	id, err := result.LastInsertId()

	if err != nil {
		return nil, err
	}

	return r.FindByID(int(id))
}

func (r *TaskRepository) FindAll() ([]models.Task, error) {
	query := `
		SELECT
			id,
			title,
			description,
			status,
			priority,
			created_at,
			updated_at
		FROM tasks
		ORDER BY id DESC
	`

	rows, err := r.DB.Query(query)

	if err != nil {
		return nil, err
	}

	defer rows.Close()

	tasks := []models.Task{}

	for rows.Next() {
		var task models.Task

		err := rows.Scan(
			&task.ID,
			&task.Title,
			&task.Description,
			&task.Status,
			&task.Priority,
			&task.CreatedAt,
			&task.UpdatedAt,
		)

		if err != nil {
			return nil, err
		}

		tasks = append(tasks, task)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return tasks, nil
}

func (r *TaskRepository) FindByID(id int) (*models.Task, error) {
	query := `
		SELECT
			id,
			title,
			description,
			status,
			priority,
			created_at,
			updated_at
		FROM tasks
		WHERE id = ?
	`

	var task models.Task

	err := r.DB.QueryRow(query, id).Scan(
		&task.ID,
		&task.Title,
		&task.Description,
		&task.Status,
		&task.Priority,
		&task.CreatedAt,
		&task.UpdatedAt,
	)

	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, sql.ErrNoRows
		}

		return nil, err
	}

	return &task, nil
}

func (r *TaskRepository) Update(
	id int,
	input models.UpdateTaskInput,
) (*models.Task, error) {

	query := `
		UPDATE tasks
		SET
			title = ?,
			description = ?,
			status = ?,
			priority = ?,
			updated_at = CURRENT_TIMESTAMP
		WHERE id = ?
	`

	result, err := r.DB.Exec(
		query,
		input.Title,
		input.Description,
		input.Status,
		input.Priority,
		id,
	)

	if err != nil {
		return nil, err
	}

	rowsAffected, err := result.RowsAffected()

	if err != nil {
		return nil, err
	}

	if rowsAffected == 0 {
		return nil, sql.ErrNoRows
	}

	return r.FindByID(id)
}

func (r *TaskRepository) Delete(id int) error {
	query := `
		DELETE FROM tasks
		WHERE id = ?
	`

	result, err := r.DB.Exec(query, id)

	if err != nil {
		return err
	}

	rowsAffected, err := result.RowsAffected()

	if err != nil {
		return err
	}

	if rowsAffected == 0 {
		return sql.ErrNoRows
	}

	return nil
}