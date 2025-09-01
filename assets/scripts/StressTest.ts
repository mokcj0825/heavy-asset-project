import { _decorator, Component, Node, Sprite, SpriteFrame, resources, Vec3 } from 'cc';
const { ccclass } = _decorator;

@ccclass('StressTest')
export class StressTest extends Component {
    private imagePaths: string[] = [
        'ptr-01/spriteFrame',
        'ptr-02/spriteFrame',
        'ptr-03/spriteFrame',
        'ptr-04/spriteFrame',
        'ptr-05/spriteFrame',
        'ptr-06/spriteFrame',
        'ptr-07/spriteFrame',
        'ptr-08/spriteFrame',
    ];

    private loadedFrames: SpriteFrame[] = [];
    private nodes: Node[] = [];

    onLoad() {
        this.preloadImages();
    }

    preloadImages() {
        let loaded = 0;
        for (const path of this.imagePaths) {
            resources.load(path, SpriteFrame, (err, sf) => {
                if (err) {
                    console.error(`Load failed: ${path}`, err);
                    return;
                }
                this.loadedFrames.push(sf);
                loaded++;
                if (loaded === this.imagePaths.length) {
                    this.createSprites();
                }
            });
        }
    }

    createSprites() {
        const repeat = 10; 
        for (let i = 0; i < this.loadedFrames.length; i++) {
            for (let j = 0; j < repeat; j++) {
                const node = new Node(`Image_${i}_${j}`);
                const sprite = node.addComponent(Sprite);
                sprite.spriteFrame = this.loadedFrames[i];

                const x = Math.random() * 1920 - 960;
                const y = Math.random() * 1080 - 540;
                node.setPosition(x, y);

                node.setScale(new Vec3(0.25, 0.25, 1));

                this.node.addChild(node);
                this.nodes.push(node);
            }
            console.log(`Loaded ${this.loadedFrames.length} images`);
        }
    }

    update(dt: number) {
        for (const node of this.nodes) {
            const rotation = node.eulerAngles;
            node.setRotationFromEuler(rotation.x, rotation.y, rotation.z + dt * 30);
        }
    }
}
