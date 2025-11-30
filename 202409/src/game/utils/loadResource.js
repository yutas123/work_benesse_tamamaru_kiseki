export function loadResource(scene, allAssets, options = null) {
    const xhrSettings =
        options && options.xhrSettings ? options.xhrSettings : null;
    const imageBaseURL =
        options && options.imageBaseURL ? options.imageBaseURL : "";
    const soundBaseURL =
        options && options.soundBaseURL ? options.soundBaseURL : "";
    const videoBaseURL =
        options && options.videoBaseURL ? options.videoBaseURL : "";

    let assets = [];
    const supportedExtensions = [
        "png",
        "jpg",
        "jpeg",
        "webp",
        "svg",
        "ogg",
        "mp3",
        "wav",
        "mp4",
        "webm",
    ];

    const findJsonForAtlas = (key) => {
        for (const [_key, _value] of Object.entries(allAssets)) {
            if ( _key === key + "_data" ) {
                return _value;
            }
        }
        return null;
    };

    const isAtlasJson = (obj) => {
        return obj && obj.frames && obj.meta && obj.meta.image;
    };

    const loadAsset = (key, value) => {
        if (
            typeof value !== "string" ||
            value === null ||
            !value.includes(".")
        ) {
            return;
        }

        const parts = value.split(".");
        const extension =
            parts.length > 1 ? parts[parts.length - 1].toLowerCase() : null;

        if (!extension) return;
        if (!supportedExtensions.includes(extension)) {
            console.warn(`Unsupported resource type: ${extension}`);
            return;
        }

        const isBase64 =
            value.startsWith("data:image") || value.startsWith("data:audio");
        if (isBase64) {
            scene.textures.addBase64(key, value);
        } else {
            if (["png", "jpg", "jpeg", "webp"].includes(extension)) {
                if (!scene.textures.exists(key)) {
                    // const spriteRegex = /_([0-9]+)x([0-9]+)(-[a-zA-Z0-9]+)?\.[a-zA-Z0-9]+$/;
                    const spriteRegex = /_([0-9]+)x([0-9]+)(-[^.]+)?\.[a-zA-Z0-9]+$/;
                    const spritematch = value.match(spriteRegex);
                    // const atlasRegex = /_atlas(-[a-zA-Z0-9_]+)?\.[a-zA-Z0-9]+$/;
                    const atlasRegex = /_atlas(-[^.]+)?\.[a-zA-Z0-9]+$/;
                    const atlasmatch = value.match(atlasRegex);
                    if (spritematch) {
                        const max = Math.max(
                            parseInt(spritematch[1]),
                            parseInt(spritematch[2]),
                        );
                        scene.load.spritesheet(
                            key,
                            imageBaseURL + value,
                            {
                                frameWidth: max,
                                frameHeight: max,
                            },
                            xhrSettings,
                        );
                    } else if (atlasmatch) {
                        // console.log("load atlas:" + key + ", path: " + imageBaseURL + value)
                        const json = findJsonForAtlas(key);
                        scene.load.atlas(
                            key,
                            imageBaseURL + value,
                            json,
                            xhrSettings,
                        );
                    } else {
                        scene.load.image(
                            key,
                            imageBaseURL + value,
                            xhrSettings,
                        );
                    }
                    assets.push(key);
                    // console.log("load image:" + key + ", path: " + imageBaseURL + value)
                }
            } else if (["svg"].includes(extension)) {
                if (!scene.textures.exists(key)) {
                    scene.load.svg(
                        key,
                        imageBaseURL + value,
                        undefined,
                        xhrSettings,
                    );
                    assets.push(key);
                }
            } else if (["ogg", "mp3", "wav"].includes(extension)) {
                if (!scene.cache.audio.exists(key)) {
                    scene.load.audio(
                        key,
                        soundBaseURL + value,
                        null,
                        xhrSettings,
                    );
                    assets.push(key);
                    // console.log("load audio:" + key + ", path: " + soundBaseURL + value)
                }
            }
            if (["mp4", "webm"].includes(extension)) {
                if (!scene.cache.video.exists(key)) {
                    scene.load.video({
                        key: key,
                        url: videoBaseURL + value,
                        asBlob: true,
                        noAudio: false,
                        xhrSettings: xhrSettings,
                    });
                    assets.push(key);
                    // console.log("load video:" + key + ", path: " + videoBaseURL + value)
                }
            }
        }
    };

    const traverseAssets = (assets, parentKeys = []) => {
        if (isAtlasJson(assets)) return;
        if (assets && typeof assets === "object" && !Array.isArray(assets)) {
            for (const [key, value] of Object.entries(assets)) {
                if (key === "movie") continue;
                const newKeys = [...parentKeys, key];
                if (typeof value === "string" && value) {
                    loadAsset(newKeys.join("_"), value);
                } else {
                    traverseAssets(value, newKeys);
                }
            }
        } else if (Array.isArray(assets)) {
            assets.forEach((item, index) => {
                if (typeof item === "string") {
                    loadAsset(
                        [...parentKeys, index.toString()].join("_"),
                        item,
                    );
                } else {
                    traverseAssets(item, [...parentKeys, index.toString()]);
                }
            });
        } else {
            console.warn(`Unsupported asset type: ${typeof assets}`, assets);
        }
    };

    traverseAssets(allAssets);

    scene.load.start();

    if (assets.length > 0) {
        console.log("\n----------------------------------------");
        console.log(
            `%cScene ${scene.scene.key} Loading assets:`,
            `font-weight: bold; color: #60c6d2;`,
        );
        console.log("assets keys: ", assets);
        console.log("----------------------------------------\n");
    } else {
        // console.log('%cNo new assets to load', 'color: red;')
    }

    return assets;
}
