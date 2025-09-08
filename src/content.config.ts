import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';
import type { Mark } from './entity/mark';

const folds = defineCollection({
    loader: file("src/data/bookmark.json", {
        parser: (text) => {
            const allList = JSON.parse(text);
            const allFolds = allList.map((item: Mark) => item.fold);
            const uniqueFoldNames = [...new Set(allFolds)];
            const foldEntries = uniqueFoldNames.map(foldName => ({
                id: foldName,
                name: foldName,
                // nums: 
            }));
            return foldEntries;
        }
    }),
    schema: z.object({
        name: z.string()
    })
})

const marks = defineCollection({

    loader: file("src/data/bookmark.json"),
    schema: z.object(
        {
            url: z.string(),
            slug: z.string().optional(),
            tag: z.array(z.string()).optional(),
            fold: z.string()
        }
    )
});

export const collections = { marks, folds };