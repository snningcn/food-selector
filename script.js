// 食物类型数据
const foodTypes = [
    { icon: '🍔', name: '汉堡' },
    { icon: '🍕', name: '披萨' },
    { icon: '🍣', name: '寿司' },
    { icon: '🍜', name: '拉面' },
    { icon: '🍲', name: '火锅' },
    { icon: '🥗', name: '沙拉' },
    { icon: '🍱', name: '便当' },
    { icon: '🌮', name: '塔可' },
    { icon: '🍦', name: '冰淇淋' },
    { icon: '🍰', name: '蛋糕' },
    { icon: '🍤', name: '虾饺' },
    { icon: '🍜', name: '面条' },
    { icon: '🍔', name: '快餐' },
    { icon: '🍝', name: '意面' },
    { icon: '🥪', name: '三明治' },
    { icon: '🍛', name: '咖喱' },
    { icon: '🍗', name: '炸鸡' },
    { icon: '🍘', name: '仙贝' },
    { icon: '🥟', name: '饺子' },
    { icon: '🍿', name: '爆米花' }
];

// DOM元素
const foodWheel = document.getElementById('foodWheel');
const result = document.getElementById('result');
const selectBtn = document.getElementById('selectBtn');

// 历史记录相关DOM元素
const toggleHistoryBtn = document.getElementById('toggleHistoryBtn');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');
const historySection = document.getElementById('historySection');
const historyList = document.getElementById('historyList');

// 音效元素
const spinSound = document.getElementById('spinSound');
const winSound = document.getElementById('winSound');

// 初始化页面
function init() {
    // 生成食物项
    generateFoodItems();
    // 绑定事件
    selectBtn.addEventListener('click', startSelection);
    toggleHistoryBtn.addEventListener('click', toggleHistory);
    clearHistoryBtn.addEventListener('click', clearHistory);
    
    // 初始显示历史记录列表
    updateHistoryList();
}

// 生成食物项
function generateFoodItems() {
    foodTypes.forEach(food => {
        const foodItem = document.createElement('div');
        foodItem.className = 'food-item';
        foodItem.innerHTML = `<span class="food-icon">${food.icon}</span>`;
        foodItem.dataset.name = food.name;
        foodWheel.appendChild(foodItem);
    });
}

// 保存选择历史
function saveHistory(food) {
    // 获取现有历史记录
    const history = JSON.parse(localStorage.getItem('foodHistory') || '[]');
    
    // 创建历史记录项
    const historyItem = {
        icon: food.icon,
        name: food.name,
        time: new Date().toLocaleString('zh-CN')
    };
    
    // 添加到历史记录开头
    history.unshift(historyItem);
    
    // 限制历史记录数量（最多10条，避免页面过长）
    if (history.length > 10) {
        history.pop();
    }
    
    // 保存到localStorage
    localStorage.setItem('foodHistory', JSON.stringify(history));
    
    // 更新历史记录列表
    updateHistoryList();
}

// 切换历史记录显示/隐藏
function toggleHistory() {
    if (historySection.style.display === 'none' || historySection.style.display === '') {
        historySection.style.display = 'block';
        toggleHistoryBtn.innerHTML = '<i class="fas fa-history"></i> 隐藏历史';
    } else {
        historySection.style.display = 'none';
        toggleHistoryBtn.innerHTML = '<i class="fas fa-history"></i> 查看历史';
    }
}

// 更新历史记录列表
function updateHistoryList() {
    // 获取历史记录
    const history = JSON.parse(localStorage.getItem('foodHistory') || '[]');
    
    // 清空列表
    historyList.innerHTML = '';
    
    // 显示空历史提示
    if (history.length === 0) {
        const emptyDiv = document.createElement('div');
        emptyDiv.className = 'empty-history';
        emptyDiv.textContent = '还没有选择历史记录哦~';
        historyList.appendChild(emptyDiv);
        return;
    }
    
    // 生成历史记录项
    history.forEach(item => {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        historyItem.innerHTML = `
            <div class="history-food">${item.icon} ${item.name}</div>
            <div class="history-time">${item.time}</div>
        `;
        historyList.appendChild(historyItem);
    });
}

// 清除历史记录
function clearHistory() {
    if (confirm('确定要清除所有历史记录吗？')) {
        localStorage.removeItem('foodHistory');
        // 更新历史记录列表
        updateHistoryList();
    }
}

// 开始选择
function startSelection() {
    // 禁用按钮
    selectBtn.disabled = true;
    selectBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 选择中...';
    
    // 清空之前的结果
    result.textContent = '';
    result.classList.remove('show');
    
    // 播放旋转音效
    try {
        spinSound.currentTime = 0;
        spinSound.play().catch(error => {
            console.log('旋转音效播放错误:', error);
        });
    } catch (error) {
        console.log('旋转音效播放错误:', error);
    }
    
    // 获取所有食物项
    const foodItems = document.querySelectorAll('.food-item');
    
    // 隐藏所有食物项
    foodItems.forEach(item => {
        item.style.opacity = '0.3';
        item.style.transform = 'scale(0.8)';
    });
    
    // 随机闪烁并快速切换高亮
    let currentIndex = 0;
    const highlightInterval = setInterval(() => {
        // 恢复所有项的默认状态
        foodItems.forEach((item, index) => {
            if (index !== currentIndex) {
                item.style.opacity = '0.3';
                item.style.transform = 'scale(0.8)';
            }
        });
        
        // 高亮当前项
        const currentItem = foodItems[currentIndex];
        currentItem.style.opacity = '1';
        currentItem.style.transform = 'scale(1.5) rotate(10deg)';
        
        // 移动到下一项
        currentIndex = (currentIndex + 1) % foodItems.length;
    }, 100);
    
    // 随机选择一个食物
    const randomIndex = Math.floor(Math.random() * foodTypes.length);
    
    // 加速一段时间后停止在选中项
    setTimeout(() => {
        // 减慢速度
        clearInterval(highlightInterval);
        
        let slowIndex = 0;
        const slowHighlightInterval = setInterval(() => {
            // 恢复所有项的默认状态
            foodItems.forEach((item, index) => {
                if (index !== slowIndex) {
                    item.style.opacity = '0.3';
                    item.style.transform = 'scale(0.8)';
                }
            });
            
            // 高亮当前项
            const currentItem = foodItems[slowIndex];
            currentItem.style.opacity = '1';
            currentItem.style.transform = 'scale(1.5) rotate(10deg)';
            
            // 检查是否到达选中项
            if (slowIndex === randomIndex) {
                clearInterval(slowHighlightInterval);
                
                // 显示结果
                setTimeout(() => {
                    // 播放中奖音效
                    try {
                        winSound.currentTime = 0;
                        winSound.play().catch(error => {
                            console.log('中奖音效播放错误:', error);
                        });
                    } catch (error) {
                        console.log('中奖音效播放错误:', error);
                    }
                    
                    const selectedFood = foodTypes[randomIndex];
                    result.innerHTML = `🎉 今天吃：<strong>${selectedFood.icon} ${selectedFood.name}</strong> 🎉`;
                    result.classList.add('show');
                    
                    // 保存到历史记录
                    saveHistory(selectedFood);
                    
                    // 恢复按钮状态
                    selectBtn.disabled = false;
                    selectBtn.innerHTML = '<i class="fas fa-dice"></i> 重新选择';
                    
                    // 恢复所有食物项样式
                    setTimeout(() => {
                        foodItems.forEach(item => {
                            item.style.opacity = '1';
                            item.style.transform = '';
                        });
                    }, 2000);
                }, 500);
            } else {
                // 移动到下一项
                slowIndex = (slowIndex + 1) % foodItems.length;
            }
        }, 200); // 减慢到200ms/项
    }, 1500); // 快速闪烁1.5秒
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', init);