const resizer = document.getElementById('resizer');
const leftPanel = document.querySelector('.left-panel');
const container = document.querySelector('.container');

resizer.addEventListener('mousedown', onMouseDown);

function onMouseDown(e) {
    // 阻止默认行为，防止拖拽时选中文字
    e.preventDefault();

    // 记录鼠标的初始 X 坐标
    const startX = e.clientX;
    // 记录左侧面板的初始宽度
    const startWidth = leftPanel.offsetWidth;

    // 添加拖拽时的样式
    document.body.classList.add('resizing');

    function onMouseMove(e) {
        // 计算鼠标移动的距离
        const deltaX = e.clientX - startX;
        // 计算新的宽度
        const newWidth = startWidth + deltaX;

        // 设置最小和最大宽度
        const minWidth = 100;
        const maxWidth = container.offsetWidth - 100;

        if (newWidth >= minWidth && newWidth <= maxWidth) {
            leftPanel.style.flexBasis = `${newWidth}px`;
        }
    }

    function onMouseUp() {
        // 移除事件监听器
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
        // 移除拖拽时的样式
        document.body.classList.remove('resizing');
    }

    // 在 document 上监听，确保鼠标移出拖拽条后也能继续拖拽
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
}