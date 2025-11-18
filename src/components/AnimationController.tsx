import React, { useState } from 'react';

const AnimationController = ({ currentAnimation, onAnimationChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Fox模型常见的动画名称
  const animations = [
    { name: 'idle', label: '休息', icon: '🧘', description: 'Fox is resting' },
    { name: 'walk', label: '走路', icon: '🚶', description: 'Fox is walking' },
    { name: 'run', label: '跑步', icon: '🏃', description: 'Fox is running' },
    { name: 'jump', label: '跳跃', icon: '🦘', description: 'Fox is jumping' },
    { name: 'sit', label: '坐下', icon: '🪑', description: 'Fox is sitting' },
    { name: 'attack', label: '攻击', icon: '⚔️', description: 'Fox is attacking' },
    { name: 'dance', label: '跳舞', icon: '🕺', description: 'Fox is dancing' },
    { name: 'death', label: '倒下', icon: '😵', description: 'Fox is playing dead' }
  ];

  const currentAnimationData = animations.find(anim => anim.name === currentAnimation) || animations[0];

  return (
    <div className="modern-card max-w-md">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-white">Fox 动画控制</h3>
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full transition-colors duration-300 ${
            currentAnimation === 'idle' ? 'bg-emerald-400' : 'bg-blue-400'
          }`}></div>
          <span className="text-sm text-slate-400">{currentAnimationData.description}</span>
        </div>
      </div>

      {/* 当前动画显示 */}
      <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-xl p-4 mb-4 border border-blue-500/30">
        <div className="flex items-center space-x-3">
          <span className="text-3xl">{currentAnimationData.icon}</span>
          <div>
            <p className="text-white font-medium text-lg">{currentAnimationData.label}</p>
            <p className="text-slate-400 text-sm">{currentAnimationData.name}</p>
          </div>
        </div>
      </div>

      {/* 动画网格 */}
      <div className="grid grid-cols-2 gap-2">
        {animations.map((animation) => (
          <button
            key={animation.name}
            onClick={() => {
              onAnimationChange(animation.name);
              setIsOpen(false);
            }}
            className={`p-3 rounded-lg border transition-all duration-200 text-left ${
              currentAnimation === animation.name
                ? 'bg-blue-600/30 border-blue-500/50 text-white'
                : 'bg-slate-700/30 border-slate-600/50 text-slate-300 hover:bg-slate-700/50 hover:border-slate-500/50 hover:text-white'
            }`}
          >
            <div className="flex items-center space-x-2">
              <span className="text-xl">{animation.icon}</span>
              <span className="font-medium text-sm">{animation.label}</span>
            </div>
          </button>
        ))}
      </div>

      {/* 自动切换开关 */}
      <div className="mt-4 pt-4 border-t border-slate-700/50">
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-sm text-slate-300">自动切换动画</span>
          <input
            type="checkbox"
            className="sr-only peer"
            onChange={(e) => {
              if (e.target.checked) {
                // 启动自动切换逻辑
                const interval = setInterval(() => {
                  const currentIndex = animations.findIndex(anim => anim.name === currentAnimation);
                  const nextIndex = (currentIndex + 1) % animations.length;
                  onAnimationChange(animations[nextIndex].name);
                }, 3000);
                // 保存interval ID以便后续清理
                window.animationInterval = interval;
              } else {
                // 停止自动切换
                if (window.animationInterval) {
                  clearInterval(window.animationInterval);
                }
              }
            }}
          />
          <div className="relative w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
        </label>
      </div>
    </div>
  );
};

export default AnimationController;