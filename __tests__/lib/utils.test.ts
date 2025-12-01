import { cn } from '@/lib/utils';

describe('Utils Library', () => {
  describe('cn utility function', () => {
    it('merges class names correctly', () => {
      const result = cn('px-2 py-1', 'text-red-500');
      expect(result).toContain('px-2');
      expect(result).toContain('py-1');
      expect(result).toContain('text-red-500');
    });

    it('handles conditional classes', () => {
      const isActive = true;
      const result = cn('base-class', isActive && 'active-class');
      expect(result).toContain('base-class');
      expect(result).toContain('active-class');
    });

    it('handles falsy values', () => {
      const result = cn('base-class', false && 'hidden', null, undefined, '');
      expect(result).toBe('base-class');
    });

    it('overrides conflicting Tailwind classes', () => {
      // tailwind-merge should handle conflicts
      const result = cn('px-2', 'px-4');
      expect(result).toContain('px-4');
      expect(result).not.toContain('px-2');
    });

    it('handles array of classes', () => {
      const classes = ['class1', 'class2', 'class3'];
      const result = cn(classes);
      expect(result).toContain('class1');
      expect(result).toContain('class2');
      expect(result).toContain('class3');
    });
  });
});
