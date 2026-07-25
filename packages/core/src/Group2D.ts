import { Object2D } from "./Object2D.js";
import { attachObject2D, detachObject2D } from "./Object2DLifecycle.js";
import type { Group2DChild, Group2DLike, Group2DOptions } from "./Group2D.type.js";

export class Group2D extends Object2D implements Group2DLike {
  private readonly children: Group2DChild[] = [];

  public constructor(options: Group2DOptions = {}) {
    super(options);

    for (const child of options.children ?? []) {
      this.add(child);
    }
  }

  public add(child: Group2DChild): this {
    if (child === this) {
      throw new Error("Group2D cannot add itself as a child.");
    }

    if (!this.children.includes(child)) {
      if (child instanceof Group2D && containsGroup(child, this)) {
        throw new Error("Group2D cannot create a parent cycle.");
      }

      attachObject2D({ object: child, parent: this });
      this.children.push(child);
      this.markDirty();
    }

    return this;
  }

  public remove(child: Group2DChild): this {
    const index = this.children.indexOf(child);

    if (index !== -1) {
      this.children.splice(index, 1);
      detachObject2D({ object: child, parent: this });
      this.markDirty();
    }

    return this;
  }

  public clear(): void {
    for (const child of this.children) {
      detachObject2D({ object: child, parent: this });
    }

    this.children.length = 0;
    this.markDirty();
  }

  public getChildren(): readonly Group2DChild[] {
    return this.children;
  }
}

function containsGroup(group: Group2D, target: Group2D, visited = new Set<Group2D>()): boolean {
  if (group === target || visited.has(group)) {
    return true;
  }

  visited.add(group);

  return group.getChildren().some((child) => child instanceof Group2D && containsGroup(child, target, visited));
}
