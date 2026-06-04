# HappyHorse - AI 视频生成平台

基于阿里云 DashScope 异步视频生成 API 的全栈 Web 应用，支持文生视频、图生视频、参考生视频和视频编辑四种模式。

## 功能特性

- **文生视频 (T2V)**：输入文本描述，AI 生成物理真实、运动流畅的视频
- **图生视频 (I2V)**：以上传的图片作为首帧，结合文本描述生成视频
- **参考生视频 (R2V)**：上传 1-9 张参考图，通过 `[Image N]` 引用融合生成视频
- **视频编辑 (Edit)**：上传视频 + 参考图 + 文本指令，完成风格变换、局部替换等编辑

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端 | React 19 + TypeScript + Vite + Tailwind CSS |
| 后端 | Python 3.10+ + FastAPI + Uvicorn |
| AI 服务 | 阿里云 DashScope 视频合成 API |

## 项目结构

```
HappyHorseVideo/
├── .env                  # API Key 配置（不要提交到 Git）
├── backend/
│   ├── requirements.txt
│   └── app/
│       ├── main.py           # FastAPI 入口
│       ├── core/
│       │   ├── config.py     # 配置管理
│       │   └── dashscope_client.py
│       ├── routers/          # API 路由
│       │   ├── t2v.py        # 文生视频
│       │   ├── i2v.py        # 图生视频
│       │   ├── r2v.py        # 参考生视频
│       │   ├── edit.py       # 视频编辑
│       │   └── tasks.py      # 任务状态查询
│       └── schemas/
│           └── video.py      # 请求/响应模型
├── frontend/
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── src/
│       ├── main.tsx
│       ├── App.tsx
│       ├── api/client.ts
│       ├── components/
│       └── pages/
```

## 快速开始

### 1. 获取 DashScope API Key

前往 [阿里云 DashScope 控制台](https://dashscope.console.aliyun.com/) 开通服务并获取 API Key。

### 2. 配置环境变量

在项目根目录创建 `.env` 文件：

```bash
DASHSCOPE_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxx
```

### 3. 启动后端

```bash
cd backend

# 创建虚拟环境
python -m venv venv
# Windows
venv\Scripts\activate
# macOS / Linux
source venv/bin/activate

# 安装依赖
pip install -r requirements.txt

# 启动服务（默认 http://localhost:8000）
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 4. 启动前端

```bash
cd frontend

# 安装依赖
npm install

# 启动开发服务器（默认 http://localhost:5173）
npm run dev
```

启动后访问 http://localhost:5173 即可使用。

## 生产部署

### 构建前端

```bash
cd frontend
npm run build
```

构建产物输出到 `frontend/dist/`，可用 Nginx 托管静态文件。

### Nginx 参考配置

```nginx
server {
    listen 80;
    server_name your-domain.com;

    # 前端静态资源
    location / {
        root /path/to/frontend/dist;
        try_files $uri $uri/ /index.html;
    }

    # 后端 API 代理
    location /api/ {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### 后端部署

```bash
# 使用 gunicorn（推荐）
pip install gunicorn
gunicorn app.main:app -w 4 -k uvicorn.workers.UvicornWorker -b 0.0.0.0:8000
```

## API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/api/t2v` | 文生视频 |
| POST | `/api/i2v` | 图生视频 |
| POST | `/api/r2v` | 参考生视频 |
| POST | `/api/edit` | 视频编辑 |
| GET  | `/api/tasks/{task_id}` | 查询任务状态 |

## 注意事项

- 视频生成为异步流程，提交后需轮询查询状态，通常耗时 1-5 分钟
- 支持的图片格式：JPEG、PNG、WEBP
- 支持的视频格式：MP4、MOV
- 请勿将 `.env` 文件提交到公开仓库

## License

MIT
