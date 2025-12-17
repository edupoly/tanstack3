import Todolist from '@/components/Todolist'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/todolist/')({
  component: Todolist,
})