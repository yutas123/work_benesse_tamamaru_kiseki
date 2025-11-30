/**
 * Phaser.Scene、座標（x、y）、スプライトのキー、フレームを引数に取り、原点を(0,0)に設定したスプライトを作成します。
 *
 * @param {Phaser.Scene} scene スプライトを作成するシーン。
 * @param {number} x スプライトのx座標。
 * @param {number} y スプライトのy座標。
 * @param {string} key スプライトのキー。
 * @param {string | number} frame フレーム（オプション）。
 * @returns 原点を(0,0)に設定したスプライト。
 * @example
 * // スプライトを作成する
 * const sprite = addSpriteWithOrigin(this, 100, 200, 'key')
 */
export function addSpriteWithOrigin(
    scene,
    x,
    y,
    key,
    frame,
    origin = { x: null, y: null },
) {
    const sprite = scene.add.sprite(x, y, key, frame);
    if (origin) {
        sprite.setOrigin(origin.x, origin.y);
    } else {
        sprite.setOrigin(0, 0);
    }
    return sprite;
}
