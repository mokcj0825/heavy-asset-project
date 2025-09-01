import {
    _decorator, Component, Node, Sprite, SpriteFrame, resources, Layers,
    UITransform, Vec3, view, find, profiler
} from 'cc';

const { ccclass } = _decorator;

@ccclass('StressSpawner')
export class StressSpawner extends Component {
    private readonly imgFiles = [
        'ptr-01', 'ptr-02', 'ptr-03', 'ptr-04',
        'ptr-05', 'ptr-06', 'ptr-07', 'ptr-08'
    ];
    private readonly countPerImage = 8;
    private allSprites: Node[] = [];

    start() {
        console.log('StressSpawner: Start loading textures...');
        this.loadAllSpriteFrames(this.imgFiles)
            .then((frames) => {
                console.log(`Loaded ${frames.length} textures`);
                this.spawnSprites(frames);
                this.startStressAnimation();
            })
            .catch(err => console.error(err));
    }

    private async loadAllSpriteFrames(names: string[]): Promise<SpriteFrame[]> {
        const promises = names.map(name => {
            return new Promise<SpriteFrame>((resolve, reject) => {
                resources.load(`${name}/spriteFrame`, SpriteFrame, (err, frame) => {
                    if (err || !frame) {
                        reject(`Failed to load ${name}: ${err}`);
                        return;
                    }
                    resolve(frame);
                });
            });
        });
        return Promise.all(promises);
    }

    private spawnSprites(frames: SpriteFrame[]) {
        const vs = view.getVisibleSize();
        const canvas = find('Canvas');
        if (!canvas) {
            console.error('Canvas node not found!');
            return;
        }

        frames.forEach((frame, idx) => {
            for (let i = 0; i < this.countPerImage; i++) {
                const node = new Node(`Sprite_${idx}_${i}`);
                node.layer = Layers.Enum.UI_2D;
                canvas.addChild(node);

                const sp = node.addComponent(Sprite);
                sp.spriteFrame = frame;

                const ui = node.addComponent(UITransform);
                ui.setContentSize(frame.texture.width, frame.texture.height);

                const scale = Math.min(vs.width / frame.texture.width, vs.height / frame.texture.height)
                              * (0.2 + Math.random() * 0.5);
                node.setScale(new Vec3(scale, scale, 1));
                node.setPosition(
                    Math.random() * vs.width - vs.width / 2,
                    Math.random() * vs.height - vs.height / 2
                );

                this.allSprites.push(node);
            }
        });

        console.log(`Spawned ${frames.length * this.countPerImage} Sprites`);
    }

    private startStressAnimation() {
        const vs = view.getVisibleSize();
        this.schedule(() => {
            this.allSprites.forEach(node => {
                node.setRotationFromEuler(0, 0, Math.random() * 360);
                node.setPosition(
                    Math.random() * vs.width - vs.width / 2,
                    Math.random() * vs.height - vs.height / 2
                );
            });
            console.log(`Tick: ${this.allSprites.length} sprites`);
        }, 0.1);
    }

    private startSresssAnimation_alternate() {
        const vs = view.getVisibleSize();
        this.schedule(() => {
            this.allSprites.forEach(node => {
                const sprite = node.getComponent(Sprite);
                if (sprite) {
                    sprite.color = new Color(
                      Math.random() * 255,
                      Math.random() * 255,
                      Math.random() * 255,
                      255
                    );
                }
                const scale = 0.5 + Math.abs(Math.sin(performance.now() / 100 + node.uuid.length)) * 1.5;
                node.setScale(new Vec3(scale, scale, 1));
                node.setRotationFromEuler(
                  0,
                  0,
                  Math.random() * 360 + Math.sin(performance.now() / 1000) * 180
                );
                node.setPosition(
                  Math.random() * vs.width - vs.width / 2,
                  Math.random() * vs.height - vs.height / 2
                );
            });
            console.log(`Tick: Heavy renderer test on ${this.allSprites.length} sprites`);
        }, 0.1);
    }
}
