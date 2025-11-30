/**
 * Phaser.Scene、座標（x、y）、画像のキー、フレームを引数に取り、原点を(0,0)に設定した画像を作成します。
 *
 * @param {Phaser.Scene} scene 画像を作成するシーン。
 * @param {number} x 画像のx座標。
 * @param {number} y 画像のy座標。
 * @param {string} key 画像のキー。
 * @param {string | number} frame フレーム（オプション）。
 * @returns 原点を(0,0)に設定した画像。
 * @example
 * // 画像を作成する
 * const image = addImageWithOrigin(this, 100, 200, 'key')
 */
export function addImageWithOrigin(scene, x, y, key, frame) {
    const image = scene.add.image(x, y, key, frame);
    image.setOrigin(0, 0);
    return image;
}
