import express from 'express';
import cors from 'cors';

import env from './config/env.js';
import indexRoutes from './routes/index.routes.js';
import notFoundMiddleware from './middlewares/not-found.middleware.js';
import errorMiddleware from './middlewares/error.middleware.js';

const app = express();

app.use(cors({
  origin: env.clientUrl
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', indexRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
