const { pool } = require('../../src/config/database');

describe('Task Model Unit Tests', () => {
  beforeAll(async () => {
    // Setup test database connection
    await pool.query('DELETE FROM task WHERE title LIKE $1', ['Test%']);
  });

  afterAll(async () => {
    // Cleanup
    await pool.query('DELETE FROM task WHERE title LIKE $1', ['Test%']);
    await pool.end();
  });

  describe('Task Creation', () => {
    test('should create a task with valid data', async () => {
      const query = `
        INSERT INTO task (title, description)
        VALUES ($1, $2)
        RETURNING id, title, description, completed
      `;
      const values = ['Test Task', 'Test Description'];
      
      const result = await pool.query(query, values);
      
      expect(result.rows).toHaveLength(1);
      expect(result.rows[0].title).toBe('Test Task');
      expect(result.rows[0].description).toBe('Test Description');
      expect(result.rows[0].completed).toBe(false);
      expect(result.rows[0].id).toBeDefined();
    });

    test('should create a task without description', async () => {
      const query = `
        INSERT INTO task (title, description)
        VALUES ($1, $2)
        RETURNING id, title, description
      `;
      const values = ['Test Task No Desc', ''];
      
      const result = await pool.query(query, values);
      
      expect(result.rows).toHaveLength(1);
      expect(result.rows[0].title).toBe('Test Task No Desc');
      expect(result.rows[0].description).toBe('');
    });

    test('should fail to create task without title', async () => {
      const query = `
        INSERT INTO task (title, description)
        VALUES ($1, $2)
        RETURNING id
      `;
      const values = [null, 'Description'];
      
      await expect(pool.query(query, values)).rejects.toThrow();
    });
  });

  describe('Task Retrieval', () => {
    test('should retrieve only incomplete task', async () => {
      // Create test task
      await pool.query(
        'INSERT INTO task (title, completed) VALUES ($1, $2), ($3, $4)',
        ['Test Incomplete', false, 'Test Completed', true]
      );

      const query = `
        SELECT * FROM task 
        WHERE completed = false AND title LIKE $1
        ORDER BY created_at DESC
      `;
      const result = await pool.query(query, ['Test%']);
      
      expect(result.rows.length).toBeGreaterThan(0);
      result.rows.forEach(task => {
        expect(task.completed).toBe(false);
      });
    });

    test('should limit results to 5 task', async () => {
      const query = `
        SELECT * FROM task 
        WHERE completed = false
        ORDER BY created_at DESC
        LIMIT 5
      `;
      const result = await pool.query(query);
      
      expect(result.rows.length).toBeLessThanOrEqual(5);
    });
  });

  describe('Task Completion', () => {
    test('should mark task as completed', async () => {
      // Create a task
      const insertResult = await pool.query(
        'INSERT INTO task (title, description) VALUES ($1, $2) RETURNING id',
        ['Test Task To Complete', 'Test']
      );
      const taskId = insertResult.rows[0].id;

      // Mark as completed
      const updateQuery = `
        UPDATE task SET completed = true 
        WHERE id = $1 
        RETURNING id, completed
      `;
      const result = await pool.query(updateQuery, [taskId]);
      
      expect(result.rows).toHaveLength(1);
      expect(result.rows[0].completed).toBe(true);
    });
  });
});