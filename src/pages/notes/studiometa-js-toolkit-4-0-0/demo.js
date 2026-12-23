import { Base, registerComponent } from '@studiometa/js-toolkit';

class TodoItem extends Base {
  static config = { name: 'TodoItem', refs: ['remove'] };

  onRemoveClick() {
    this.$emit('remove');
  }
}

class TodoList extends Base {
  static config = {
    name: 'TodoList',
    refs: ['add', 'list', 'template', 'count'],
    components: { TodoItem },
  };

  onAddClick() {
    const { list, template } = this.$refs;
    list.append(template.content.cloneNode(true));
    this.updateCount();
  }

  onTodoItemRemove({ target }) {
    target.$el.remove();
    this.updateCount();
  }

  updateCount() {
    this.$refs.count.textContent = this.$refs.list.children.length;
  }
}

registerComponent(TodoList);
