import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth.routes'
import userRoutes from './routes/user.routes'
import errorMiddleware from './middleware/error.middleware'
import dashboardRoutes from './routes/dashboardRoutes/dashboard.routes'
import studentRoutes from './routes/studentRoutes/student.routes'
const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/students", studentRoutes);

app.use(errorMiddleware)

export default app
