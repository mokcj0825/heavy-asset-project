import { _decorator, Component, director, Scene, Node, find } from 'cc';
const { ccclass } = _decorator;

@ccclass('StressScene')
export class StressScene extends Component {
    start() {
        console.log('StressTest Scene Loaded');
        const spawnerNode = new Node('Spawner');
        this.node.addChild(spawnerNode);
        spawnerNode.addComponent('StressSpawner');
    }
}