export function exportTasksAsJSON(tasks) {
  const data = {
    version: '1.0.0',
    exportedAt: new Date().toISOString(),
    tasks: tasks
  };
  const jsonString = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `taskflow-export-${new Date().getTime()}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

export function importTasksFromJSON(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.tasks && Array.isArray(data.tasks)) {
          resolve(data.tasks);
        } else {
          reject(new Error('Invalid import file format'));
        }
      } catch (error) {
        reject(new Error('Failed to parse JSON: ' + error.message));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}

export function mergeImportedTasks(existingTasks, importedTasks) {
  const idMap = new Set(existingTasks.map(t => t.id));
  const newTasks = importedTasks.filter(t => !idMap.has(t.id));
  return [...existingTasks, ...newTasks];
}
