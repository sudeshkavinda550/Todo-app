const request = require('supertest');
const app = require('../../src/server');
const { pool } = require('../../src/config/database');

describe('Task API Integration Tests', () => {
  beforeAll(async () => {
    // Wait for database connection
    await new Promise(resolve => setTimeout(resolve, 2000));
    // Clean test data
    await pool.query('DELETE FROM task WHERE title LIKE $1', ['API Test%']);
  });

  afterAll(async () => {
    // Cleanup
    await pool.query('DELETE FROM task WHERE title LIKE $1', ['API Test%']);
    await pool.end();
  });

  describe('GET /api/task', () => {
    test('should return array of task', async () => {
      const response = await request(app)
        .get('/api/task')
        .expect('Content-Type', /json/)
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data.length).toBeLessThanOrEqual(5);
    });

    test('should return only incomplete task', async () => {
      const response = await request(app)
        .get('/api/task')
        .expect(200);

      response.body.data.forEach(task => {
        expect(task.completed).toBe(false);
        expect(task).toHaveProperty('id');
        expect(task).toHaveProperty('title');
        expect(task).toHaveProperty('description');
      });
    });
  });

  describe('POST /api/task', () => {
    test('should create a new task', async () => {
      const newTask = {
        title: 'API Test Task',
        description: 'API Test Description'
      };

      const response = await request(app)
        .post('/api/task')
        .send(newTask)
        .expect('Content-Type', /json/)
        .expect(201);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.title).toBe(newTask.title);
      expect(response.body.data.description).toBe(newTask.description);
      expect(response.body.data.completed).toBe(false);
    });

    test('should create task without description', async () => {
      const newTask = {
        title: 'API Test Task No Description'
      };

      const response = await request(app)
        .post('/api/task')
        .send(newTask)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe(newTask.title);
    });

    test('should fail without title', async () => {
      const newTask = {
        description: 'Description without title'
      };

      const response = await request(app)
        .post('/api/task')
        .send(newTask)
        .expect(400);

      expect(response.body.success).toBe(false);
    });

    test('should fail with empty title', async () => {
      const newTask = {
        title: '   ',
        description: 'Test'
      };

      const response = await request(app)
        .post('/api/task')
        .send(newTask)
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });

  describe('PUT /api/task/:id', () => {
    test('should mark task as completed', async () => {
      // First create a task
      const createResponse = await request(app)
        .post('/api/task')
        .send({
          title: 'API Test Task To Complete',
          description: 'Will be completed'
        })
        .expect(201);

      const taskId = createResponse.body.data.id;

      // Then mark it as completed
      const response = await request(app)
        .put(`/api/task/${taskId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.completed).toBe(true);
      expect(response.body.data.id).toBe(taskId);
    });

    test('should return 404 for non-existent task', async () => {
      const response = await request(app)
        .put('/api/task/999999')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Task not found');
    });

    test('should return 400 for invalid task ID', async () => {
      const response = await request(app)
        .put('/api/task/invalid')
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /health', () => {
    test('should return health status', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body).toHaveProperty('status', 'ok');
      expect(response.body).toHaveProperty('timestamp');
    });
  });
});