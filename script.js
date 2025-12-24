// ==========================================
//  PART 2: 網頁邏輯區塊 (APP LOGIC)
//  這部分處理畫面渲染、搜尋與計算
// ==========================================

let activeCategory = 'All';
let searchTerm = '';

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    // 手動建立並注入搜尋圖示，確保它能正確渲染
    const searchIconContainer = document.getElementById('search-icon-container');
    if (searchIconContainer) {
        searchIconContainer.innerHTML = lucide.icons.search.toSvg({
            class: 'text-slate-400 w-5 h-5'
        });
    }

    // 為其他靜態圖示和動態生成的圖示呼叫 createIcons
    lucide.createIcons();
    
    renderMaterials();
    calculateDose(); // 初始化計算機
});

// 搜尋功能
function filterMaterials() {
    searchTerm = document.getElementById('searchInput').value.toLowerCase();
    renderMaterials();
}

// 分類切換
function setCategory(cat) {
    activeCategory = cat;
    
    // 更新按鈕樣式
    document.querySelectorAll('.category-btn').forEach(btn => {
        const currentCat = btn.dataset.cat;
        if (currentCat === cat) {
            btn.className = "category-btn px-4 py-2 rounded-full text-sm font-medium transition-all bg-slate-800 text-white shadow-md transform scale-105";
        } else {
            let hoverClass = 'hover:bg-slate-100';
            if (currentCat === '肥料') hoverClass = 'hover:bg-emerald-50';
            else if (currentCat === '液肥/化工') hoverClass = 'hover:bg-blue-50';
            else if (currentCat === '藥劑') hoverClass = 'hover:bg-rose-50';
            else if (currentCat === '土壤/特殊') hoverClass = 'hover:bg-amber-50';
            btn.className = `category-btn px-4 py-2 rounded-full text-sm font-medium transition-all bg-white text-slate-600 ${hoverClass} border border-slate-200`;
        }
    });

    renderMaterials();
}

// 開關計算機
function toggleCalculator() {
    const panel = document.getElementById('calculatorPanel');
    panel.classList.toggle('hidden');
}

// 計算劑量
function calculateDose() {
    const water = parseFloat(document.getElementById('calcWater').value) || 0;
    const ratio = parseFloat(document.getElementById('calcRatio').value) || 1;
    
    if (ratio > 0) {
        const dose = water / ratio;
        document.getElementById('calcResult').innerText = dose.toFixed(2);
        document.getElementById('calcSpoon').innerText = (dose / 1).toFixed(1);
    }
}

// 取得顏色樣式
function getCategoryStyle(cat) {
    if (cat.includes('肥料')) return { bg: 'bg-emerald-100', text: 'text-emerald-800', icon: 'sprout' };
    if (cat.includes('液肥')) return { bg: 'bg-blue-100', text: 'text-blue-800', icon: 'flask-conical' };
    if (cat.includes('藥劑')) return { bg: 'bg-rose-100', text: 'text-rose-800', icon: 'bug' };
    if (cat.includes('土壤')) return { bg: 'bg-amber-100', text: 'text-amber-800', icon: 'leaf' };
    return { bg: 'bg-gray-100', text: 'text-gray-800', icon: 'info' };
}

// 渲染卡片
function renderMaterials() {
    const grid = document.getElementById('materialsGrid');
    const noResult = document.getElementById('noResults');
    grid.innerHTML = '';

    const filtered = materialsData.filter(item => {
        const matchesCategory = activeCategory === 'All' || item.category.includes(activeCategory);
        const searchString = searchTerm.toLowerCase();
        const matchesSearch = 
            item.name.toLowerCase().includes(searchString) ||
            item.diagnosis.toLowerCase().includes(searchString) ||
            item.effect.toLowerCase().includes(searchString) ||
            (item.tags && item.tags.some(tag => tag.toLowerCase().includes(searchString)));
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        noResult.classList.remove('hidden');
        noResult.style.display = 'block';
    } else {
        noResult.classList.add('hidden');
        noResult.style.display = 'none';
    }

    filtered.forEach(item => {
        const style = getCategoryStyle(item.category);
        
        const card = document.createElement('div');
        card.className = 'bg-white rounded-2xl shadow-sm card-hover transition-all duration-300 overflow-hidden border border-slate-100 flex flex-col h-full fade-in';
        
        card.innerHTML = `
            <div class="p-4 border-b flex justify-between items-start border-slate-100">
                <div>
                    <div class="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-bold mb-2 ${style.bg} ${style.text}">
                        <i data-lucide="${style.icon}" class="w-3 h-3"></i> ${item.category}
                    </div>
                    <h3 class="text-xl font-bold text-slate-800">${item.name}</h3>
                    <div class="text-xs font-mono text-slate-500 mt-1 bg-slate-100 inline-block px-2 py-0.5 rounded">
                        補: ${item.element}
                    </div>
                </div>
            </div>

            <!-- 診斷區塊 (黃色重點) -->
            <div class="bg-amber-50 p-4 border-b border-amber-100 flex-grow">
                <div class="flex gap-2 items-start">
                    <i data-lucide="alert-triangle" class="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5"></i>
                    <div>
                        <span class="text-xs font-bold text-amber-600 uppercase tracking-wider">適用症狀</span>
                        <p class="text-sm text-slate-800 font-medium leading-relaxed">${item.diagnosis}</p>
                    </div>
                </div>
            </div>

            <div class="p-4 space-y-4">
                <!-- 功效 -->
                <div>
                    <span class="text-xs text-slate-400 font-bold uppercase">主要功效</span>
                    <p class="text-slate-600 text-sm">${item.effect}</p>
                </div>

                <!-- 最佳拍檔 -->
                <div class="bg-indigo-50 p-3 rounded-lg border border-indigo-100">
                    <div class="flex gap-2 items-center mb-1">
                        <i data-lucide="heart-handshake" class="w-4 h-4 text-indigo-500"></i>
                        <span class="text-xs font-bold text-indigo-600">最佳拍檔</span>
                    </div>
                    <p class="text-sm text-indigo-900 font-medium">${item.partner}</p>
                </div>

                <!-- 用量區塊 -->
                <div class="grid grid-cols-2 gap-2 text-sm">
                    ${(item.foliar || item.root) ? `
                    <div class="col-span-2 grid grid-cols-2 gap-2">
                        <div class="bg-slate-50 p-2 rounded border border-slate-100">
                            <div class="flex items-center gap-1 text-slate-400 mb-1">
                                <i data-lucide="leaf" class="w-3 h-3"></i> <span class="text-xs">葉噴</span>
                            </div>
                            <span class="font-mono font-bold text-slate-700">${item.foliar || '-'}</span>
                        </div>
                        <div class="bg-slate-50 p-2 rounded border border-slate-100">
                            <div class="flex items-center gap-1 text-slate-400 mb-1">
                                <i data-lucide="droplet" class="w-3 h-3"></i> <span class="text-xs">灌根</span>
                            </div>
                            <span class="font-mono font-bold text-slate-700">${item.root || '-'}</span>
                        </div>
                    </div>` : ''}
                    
                    <div class="col-span-2 bg-emerald-50 p-3 rounded border border-emerald-100">
                        <div class="flex items-center gap-1 text-emerald-600 mb-1">
                            <i data-lucide="sprout" class="w-4 h-4"></i> <span class="text-xs font-bold">5吋盆建議用量</span>
                        </div>
                        <p class="font-bold text-emerald-800 text-sm">${item.pot5}</p>
                    </div>
                </div>

                <!-- 警告 -->
                <div class="pt-2 border-t border-slate-100">
                    <p class="text-xs text-rose-500 flex items-start gap-1">
                        <i data-lucide="info" class="w-3 h-3 mt-0.5 flex-shrink-0"></i>
                        ${item.warning}
                    </p>
                </div>
            </div>
        `;
        
        grid.appendChild(card);
    });
    
    // 重新渲染圖示
    lucide.createIcons();
}