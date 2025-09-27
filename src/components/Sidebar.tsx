import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Home, ClipboardList, Settings, Plus, Trash2 } from 'lucide-react';
import { useTodo } from '../contexts/TodoContext';

const Sidebar = () => {
  const { categories, selectedCategory, setSelectedCategory, getCategoryStats, stats, addCategory, deleteCategory } = useTodo();
  const [isAddCategoryOpen, setIsAddCategoryOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryColor, setNewCategoryColor] = useState('bg-blue-200 text-blue-800 dark:bg-blue-900 dark:text-blue-200');

  const colorOptions = [
    'bg-blue-200 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    'bg-green-200 text-green-800 dark:bg-green-900 dark:text-green-200',
    'bg-yellow-200 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    'bg-red-200 text-red-800 dark:bg-red-900 dark:text-red-200',
    'bg-purple-200 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    'bg-pink-200 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
    'bg-indigo-200 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200'
  ];

  const handleAddCategory = () => {
    if (!newCategoryName.trim()) return;
    addCategory(newCategoryName, newCategoryColor);
    setNewCategoryName('');
    setIsAddCategoryOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 px-2 py-2">
          MAIN MENU
        </div>
        <Button variant="ghost" className="w-full justify-start gap-2">
          <Home className="h-4 w-4" />
          Dashboard
        </Button>
        <Button variant="ghost" className="w-full justify-start gap-2 bg-gray-100 dark:bg-gray-700">
          <ClipboardList className="h-4 w-4" />
          Tasks
        </Button>
        <Button variant="ghost" className="w-full justify-start gap-2">
          <Settings className="h-4 w-4" />
          Settings
        </Button>
      </div>

      <div className="space-y-1">
        <div className="flex items-center justify-between px-2 py-2">
          <div className="text-xs font-semibold text-gray-500 dark:text-gray-400">
            TASK CATEGORIES
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="h-6 w-6 p-0"
            onClick={() => setIsAddCategoryOpen(true)}
          >
            <Plus className="h-3 w-3" />
          </Button>
        </div>

        <div
          className={`flex items-center justify-between px-3 py-2 text-sm rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer ${
            selectedCategory === null ? 'bg-gray-100 dark:bg-gray-700' : ''
          }`}
          onClick={() => setSelectedCategory(null)}
        >
          <span>All Categories</span>
          <Badge variant="outline" className="text-xs">
            {stats.total}
          </Badge>
        </div>

        {categories.map(category => {
          const categoryStats = getCategoryStats(category.id);
          return (
            <div
              key={category.id}
              className={`flex items-center justify-between px-3 py-2 text-sm rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer group ${
                selectedCategory === category.id ? 'bg-gray-100 dark:bg-gray-700' : ''
              }`}
              onClick={() => setSelectedCategory(category.id)}
            >
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <div className={`w-2 h-2 rounded-full ${category.color.split(' ')[0]}`} />
                <span className="truncate">{category.name}</span>
              </div>
              <div className="flex items-center gap-1">
                <Badge variant="outline" className="text-xs">
                  {categoryStats.total}
                </Badge>
                {!['general', 'work', 'personal', 'shopping', 'ideas'].includes(category.id) && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-5 w-5 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteCategory(category.id);
                    }}
                  >
                    <Trash2 className="h-3 w-3 text-red-500" />
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="space-y-2 pt-4 border-t dark:border-gray-700">
        <div className="px-3 flex flex-col gap-2">
          <div className="flex justify-between items-center text-sm">
            <span>Storage</span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {stats.storage.used} KB / {stats.storage.total} KB
            </span>
          </div>
          <div className="h-1.5 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="bg-primary h-full rounded-full transition-all duration-300"
              style={{ width: `${stats.storage.percentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Add Category Dialog */}
      <Dialog open={isAddCategoryOpen} onOpenChange={setIsAddCategoryOpen}>
        <DialogContent className="dark:bg-gray-800">
          <DialogHeader>
            <DialogTitle>Add New Category</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="category-name">Category Name</Label>
              <Input
                id="category-name"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="Enter category name"
                className="dark:bg-gray-700 dark:border-gray-600"
              />
            </div>
            <div className="space-y-2">
              <Label>Color</Label>
              <div className="flex flex-wrap gap-2">
                {colorOptions.map(color => (
                  <button
                    key={color}
                    className={`w-6 h-6 rounded-full ${color.split(' ')[0]} ${
                      newCategoryColor === color ? 'ring-2 ring-offset-2 ring-primary' : ''
                    }`}
                    onClick={() => setNewCategoryColor(color)}
                  />
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddCategoryOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddCategory}>Add Category</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Sidebar;