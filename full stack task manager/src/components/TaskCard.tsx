import { Task, TaskStatus } from '@/types/task';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Edit2, Trash2, CheckCircle2, Circle, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: TaskStatus) => void;
}

const statusConfig: Record<TaskStatus, { label: string; icon: React.ReactNode; className: string }> = {
  todo: {
    label: 'To Do',
    icon: <Circle className="w-4 h-4" />,
    className: 'bg-status-todo/10 text-status-todo border-status-todo/30',
  },
  in_progress: {
    label: 'In Progress',
    icon: <Clock className="w-4 h-4" />,
    className: 'bg-status-in-progress/10 text-status-in-progress border-status-in-progress/30',
  },
  done: {
    label: 'Done',
    icon: <CheckCircle2 className="w-4 h-4" />,
    className: 'bg-status-done/10 text-status-done border-status-done/30',
  },
};

export function TaskCard({ task, onEdit, onDelete, onStatusChange }: TaskCardProps) {
  const status = statusConfig[task.status];
  const isOverdue = task.due_date && new Date(task.due_date) < new Date() && task.status !== 'done';

  const cycleStatus = () => {
    const statusOrder: TaskStatus[] = ['todo', 'in_progress', 'done'];
    const currentIndex = statusOrder.indexOf(task.status);
    const nextStatus = statusOrder[(currentIndex + 1) % statusOrder.length];
    onStatusChange(task.id, nextStatus);
  };

  return (
    <Card className={cn(
      "group transition-all duration-200 hover:shadow-md-custom animate-fade-in",
      task.status === 'done' && "opacity-70"
    )}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <button
            onClick={cycleStatus}
            className="mt-1 flex-shrink-0 transition-transform hover:scale-110"
            title="Click to change status"
          >
            <div className={cn(
              "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
              task.status === 'done' ? "bg-status-done border-status-done text-primary-foreground" :
              task.status === 'in_progress' ? "border-status-in-progress text-status-in-progress" :
              "border-muted-foreground/30"
            )}>
              {task.status === 'done' && <CheckCircle2 className="w-4 h-4" />}
              {task.status === 'in_progress' && <Clock className="w-3 h-3" />}
            </div>
          </button>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h3 className={cn(
                "font-semibold text-foreground line-clamp-2",
                task.status === 'done' && "line-through text-muted-foreground"
              )}>
                {task.title}
              </h3>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => onEdit(task)}
                >
                  <Edit2 className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-destructive hover:text-destructive"
                  onClick={() => onDelete(task.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            {task.description && (
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                {task.description}
              </p>
            )}
            
            <div className="flex items-center gap-2 mt-3 flex-wrap">
              <Badge variant="outline" className={cn("text-xs font-medium", status.className)}>
                {status.icon}
                <span className="ml-1">{status.label}</span>
              </Badge>
              
              {task.due_date && (
                <Badge 
                  variant="outline" 
                  className={cn(
                    "text-xs",
                    isOverdue ? "bg-destructive/10 text-destructive border-destructive/30" : "text-muted-foreground"
                  )}
                >
                  <Calendar className="w-3 h-3 mr-1" />
                  {format(new Date(task.due_date), 'MMM d, yyyy')}
                  {isOverdue && <span className="ml-1 font-medium">Overdue</span>}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
