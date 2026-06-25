import next from "eslint-config-next"

const eslintConfig = [
    ...next,
    {
        ignores: [".next/**", "drizzle/**", "node_modules/**"],
    },
]

export default eslintConfig
