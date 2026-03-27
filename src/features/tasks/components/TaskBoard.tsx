"use client";

import { useMemo, useState } from "react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
} from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { Task, TaskStatus } from "@prisma/client";
import { TaskColumn } from "./TaskColumn";
import { TaskCard } from "./TaskCard";
import { CreateTaskInline } from "./CreateTaskInline";
import { useTasks, useReorderTasks } from "../api";

interface TaskBoardProps {
  spaceId: string;
  subjectId?: string;
}

export function TaskBoard({ spaceId, subjectId }: TaskBoardProps) {
  const { data: tasks, isLoading, error } = useTasks(spaceId, subjectId);
  const { mutate: reorderTasks } = useReorderTasks();

  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [localTasks, setLocalTasks] = useState<Task[] | null>(null);

  // Use local state if dragging, else use server data
  const displayTasks = localTasks ?? tasks ?? [];

  const sortedTasks = useMemo(() => {
    if (activeTask || !tasks) return displayTasks;
    // ensure tasks reflect original initial ordering
    return [...displayTasks].sort((a, b) => a.position - b.position);
  }, [displayTasks, activeTask, tasks]);

  const columns = useMemo(() => {
    return {
      TODO: sortedTasks.filter(t => t.status === "TODO"),
      IN_PROGRESS: sortedTasks.filter(t => t.status === "IN_PROGRESS"),
      DONE: sortedTasks.filter(t => t.status === "DONE"),
    };
  }, [sortedTasks]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  if (isLoading) {
    return (
      <div className="flex gap-6 overflow-x-auto pb-6 animate-pulse">
        {[1, 2, 3].map((i) => (
          <div key={i} className="w-[300px] h-[500px] bg-zinc-100 dark:bg-zinc-800/50 rounded-xl"></div>
        ))}
      </div>
    );
  }

  if (error) {
    return <div className="text-red-500">Error loading tasks.</div>;
  }

  const onDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const task = displayTasks.find(t => t.id === active.id);
    if (task) {
      setActiveTask(task);
      setLocalTasks(displayTasks);
    }
  };

  const onDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveTask = active.data.current?.type === "Task";
    const isOverTask = over.data.current?.type === "Task";
    const isOverColumn = over.data.current?.type === "Column";

    if (!isActiveTask) return;

    setLocalTasks((prev) => {
      if (!prev) return prev;
      const activeIndex = prev.findIndex(t => t.id === activeId);
      if (activeIndex === -1) return prev;

      if (isOverTask) {
        const overIndex = prev.findIndex(t => t.id === overId);
        
        if (prev[activeIndex].status !== prev[overIndex].status) {
          const newTasks = [...prev];
          newTasks[activeIndex] = { ...newTasks[activeIndex], status: newTasks[overIndex].status };
          return arrayMove(newTasks, activeIndex, overIndex);
        }
        
        return arrayMove(prev, activeIndex, overIndex);
      }

      if (isOverColumn) {
        const newStatus = overId as TaskStatus;
        if (prev[activeIndex].status !== newStatus) {
            const newTasks = [...prev];
            newTasks[activeIndex] = { ...newTasks[activeIndex], status: newStatus };
            return arrayMove(newTasks, activeIndex, newTasks.length - 1);
        }
      }

      return prev;
    });
  };

  const onDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (!over) {
      setActiveTask(null);
      setLocalTasks(null);
      return;
    }

    const currentTasks = localTasks || displayTasks;
    const activeId = active.id;
    
    const activeTaskFinal = currentTasks.find(t => t.id === activeId);
    if (!activeTaskFinal) {
      setActiveTask(null);
      setLocalTasks(null);
      return;
    }

    const { status } = activeTaskFinal;
    const statusTasks = currentTasks.filter(t => t.status === status);
    const newIndex = statusTasks.findIndex(t => t.id === activeId);

    let newPosition = 1024;
    
    if (statusTasks.length === 1) {
       newPosition = 1024;
    } else if (newIndex === 0) {
       newPosition = statusTasks[1].position / 2;
    } else if (newIndex === statusTasks.length - 1) {
       newPosition = statusTasks[statusTasks.length - 2].position + 1024;
    } else {
       newPosition = (statusTasks[newIndex - 1].position + statusTasks[newIndex + 1].position) / 2;
    }

    // Clean up local drag state
    setActiveTask(null);
    setLocalTasks(null);

    const updatePayload = {
        id: activeId as string,
        position: newPosition,
        status: status,
    };

    reorderTasks({ spaceId, subjectId, updates: [updatePayload] });
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragEnd={onDragEnd}
    >
      <div className="flex gap-6 overflow-x-auto pb-6 h-full items-start">
        <TaskColumn status="TODO" tasks={columns.TODO}>
          <CreateTaskInline spaceId={spaceId} />
        </TaskColumn>
        <TaskColumn status="IN_PROGRESS" tasks={columns.IN_PROGRESS} />
        <TaskColumn status="DONE" tasks={columns.DONE} />
      </div>

      <DragOverlay>
        {activeTask ? <TaskCard task={activeTask} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
