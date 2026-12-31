import type { FC } from "react";
import type { StyleProp } from "react-native";
import { Image, type ImageStyle } from "expo-image";

import type { PosterSize } from "@/hooks";

type TmdbImageProps =
    | {
          type: "poster";
          path: string | undefined;
          style?: StyleProp<ImageStyle>;
          size?: PosterSize;
      }
    | {
          type: "backdrop";
          path: string | undefined;
          style?: StyleProp<ImageStyle>;
          size?: "thumbnail" | "full";
      };

const posterSizes: Record<PosterSize, string> = {
    tiny: "w185",
    small: "w342",
    medium: "w500",
    large: "w780",
};

export const TmdbImage: FC<TmdbImageProps> = ({ type, path, style, size }) => {
    let imageSize = "w1280";
    if (type === "poster") {
        imageSize = posterSizes[(size as PosterSize | undefined) ?? "large"];
    }
    if (type === "backdrop" && size === "thumbnail") {
        imageSize = "w780";
    }

    return (
        <Image
            source={`https://image.tmdb.org/t/p/${imageSize}${path}`}
            cachePolicy="memory-disk"
            recyclingKey={path}
            style={[
                type === "poster"
                    ? {
                          height: 75,
                          width: 50,
                      }
                    : {
                          height: 300,
                          width: "100%",
                      },
                style,
            ]}
        />
    );
};

TmdbImage.displayName = "TmdbImage";
