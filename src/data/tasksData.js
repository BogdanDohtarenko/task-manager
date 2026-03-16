const tasksData = {
  tasks: [
    {
      id: 1,
      title: 'Создать компоненты React',
      description: 'Разработать базовые UI компоненты для задачника',
      priority: 'high',
      status: 'completed',
      createdAt: '2025-03-15'
    },
    {
      id: 2,
      title: 'Изучить JSX синтаксис',
      description: 'Понять отличия JSX от HTML и особенности использования',
      priority: 'high',
      status: 'active',
      createdAt: '2025-03-16'
    },
    {
      id: 3,
      title: 'Написать моковые данные',
      description: 'Создать тестовые данные для разработки',
      priority: 'medium',
      status: 'active',
      createdAt: '2025-03-16'
    },
    {
      id: 4,
      title: 'Добавить стили для компонентов',
      description: 'Оформить компоненты с помощью CSS',
      priority: 'medium',
      status: 'pending',
      createdAt: '2025-03-17'
    },
    {
      id: 5,
      title: 'Реализовать фильтрацию задач',
      description: 'Добавить возможность фильтровать по статусу и приоритету',
      priority: 'high',
      status: 'pending',
      createdAt: '2025-03-17'
    },
    {
      id: 6,
      title: 'Провести код-ревью',
      description: 'Проверить код на соответствие стандартам',
      priority: 'low',
      status: 'active',
      createdAt: '2025-03-18'
    }
  ],
  
  priorities: ['high', 'medium', 'low'],
  statuses: ['active', 'pending', 'completed']
};

export default tasksData;