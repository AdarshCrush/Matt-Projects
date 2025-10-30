import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Middleware: after Topic changes, create a MeiliSync queue item
prisma.$use(async (params, next) => {
  const result = await next(params);

  // Only act on Topic model
  if (params.model === 'Topic') {
    try {
      const action = params.action; // create | update | delete
      const topic = result; // created/updated/deleted record (for delete it may be the deleted record)

      const payload = {
        id: topic.id,
        title: topic.title,
        description: topic.description,
        technology: topic.technology,
        status: topic.status,
        createdAt: topic.createdAt,
      };

      // enqueue a sync row (small DB write, fast)
      await prisma.meiliSync.create({
        data: {
          topicId: topic.id,
          action: action === 'delete' ? 'delete' : action, // map prisma actions to our actions
          payload,
        },
      });
    } catch (e) {
      // never break the user request if enqueue fails — just log
      console.error('Failed to enqueue MeiliSync', e);
    }
  }

  return result;
});

export default prisma;
