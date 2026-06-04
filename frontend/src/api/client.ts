import axios from 'axios';
import type { T2VRequest, TaskCreateResponse, TaskQueryResponse } from '../types';

const API_BASE = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function createT2V(data: T2VRequest): Promise<TaskCreateResponse> {
  const res = await api.post('/api/t2v', data);
  return res.data;
}

export async function createI2V(formData: FormData): Promise<TaskCreateResponse> {
  const res = await api.post('/api/i2v', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
}

export async function createR2V(formData: FormData): Promise<TaskCreateResponse> {
  const res = await api.post('/api/r2v', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
}

export async function createEdit(formData: FormData): Promise<TaskCreateResponse> {
  const res = await api.post('/api/edit', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
}

export async function getTask(taskId: string): Promise<TaskQueryResponse> {
  const res = await api.get(`/api/tasks/${taskId}`);
  return res.data;
}
