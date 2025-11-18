interface AnimationControllerProps {
  currentAnimation?: string;
  onAnimationChange?: (animation: string) => void;
}

const AnimationController = (_props: AnimationControllerProps) => {
  // 这个组件目前没有使用，所以简化为空实现
  return null;
};

export default AnimationController;