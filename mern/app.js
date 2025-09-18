angular.module('todoApp', [])
    .controller('TodoController', function($scope) {
        $scope.todos = [
            { text: 'Learn AngularJS', done: false },
            { text: 'Build a To-Do list', done: true }
        ];

        $scope.addTodo = function() {
            if ($scope.newTodoText) {
                $scope.todos.push({ text: $scope.newTodoText, done: false });
                $scope.newTodoText = ''; // Clear input
            }
        };

        $scope.removeTodo = function(todoToRemove) {
            $scope.todos = $scope.todos.filter(function(todo) {
                return todo !== todoToRemove;
            });
        };

        $scope.remaining = function() {
            var count = 0;
            angular.forEach($scope.todos, function(todo) {
                count += todo.done ? 0 : 1;
            });
            return count;
        };
    });