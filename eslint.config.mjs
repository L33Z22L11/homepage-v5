import antfu from '@antfu/eslint-config'
import css from '@zinkawaii/eslint-config-css'
import { defineConfig } from 'eslint/config'

export default antfu({
	ignores: ['*.yaml'],
	stylistic: {
		indent: 'tab',
	},
	pnpm: true,
	jsonc: {
		overrides: {
			'jsonc/indent': ['error', 2],
		},
	},
	// @keep-sorted
	rules: {
		'vue/block-lang': [
			'warn',
			{
				script: {
					lang: ['ts', 'tsx'],
				},
				style: {
					lang: ['css'],
					allowNoLang: true,
				},
			},
		],
		'vue/enforce-style-attribute': [
			'warn',
			{
				allow: ['scoped'],
			},
		],
		'vue/html-indent': [
			'error',
			'tab',
			{ baseIndent: 0 },
		],
		'vue/singleline-html-element-content-newline': [
			'error',
			{
				// @keep-sorted
				externalIgnores: ['ZLink', 'ZRawLink'],
			},
		],
		'yaml/indent': ['error', 2],
	},
}, {
	files: ['**/*.json'],
	rules: {
		'style/eol-last': ['warn', 'never'],
	},
}).append({
	files: ['app/**/*.css'],
	extends: defineConfig(css),
	rules: {
		'css-stylistic/indentation': ['error', 'tab'],
	},
}).setDefaultIgnores(prevs => [
	...prevs,
	'**/*.css',
])
