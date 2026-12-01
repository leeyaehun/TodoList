package backend;

import org.springframework.stereotype.Service;
import java.util.List;
import org.springframework.jdbc.core.JdbcTemplate;

@Service
public class TaskService {
    private final JdbcTemplate jdbcTemplate;

    public TaskService(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public void addTask(Task task) {
        String sql = "INSERT INTO tasks (title, completed) VALUES (?, ?)";
        jdbcTemplate.update(sql, task.getTitle(), false);
    }

    public List<Task> getAllTasks() {
        String sql = "SELECT * FROM tasks";

        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            Task task = new Task(
                    rs.getLong("id"),
                    rs.getString("title")
            );

            task.setCompleted(rs.getBoolean("completed"));

            return task;
        });
    }

    public void completeTask(Long id) {
        String sql = "UPDATE tasks SET completed = ? WHERE id = ?";
        jdbcTemplate.update(sql, true, id);
    }

    public void deleteTask(Long id) {
        String sql = "DELETE FROM tasks WHERE id = ?";
        jdbcTemplate.update(sql, id);
    }
}
