/**
 * BLOCK: latest-articles-block
 *
 * Registering a basic block with Gutenberg.
 * Simple block, renders and saves the same content without any interactivity.
 */

//  Import CSS.
import './editor.scss';
import './style.scss';

const {__} = wp.i18n; // Import __() from wp.i18n
const {registerBlockType} = wp.blocks; // Import registerBlockType() from wp.blocks
const {
	RichText,
	InspectorControls,
} = wp.blockEditor;
const {PanelBody, TextControl, ToggleControl} = wp.components;


/**
 * Register: aa Gutenberg Block.
 *
 * Registers a new block provided a unique name and an object defining its
 * behavior. Once registered, the block is made editor as an option to any
 * editor interface where blocks are implemented.
 *
 * @link https://wordpress.org/gutenberg/handbook/block-api/
 * @param  {string}   name     Block name.
 * @param  {Object}   settings Block settings.
 * @return {?WPBlock}          The block, if it has been successfully
 *                             registered; otherwise `undefined`.
 */
registerBlockType('cgb/latest-articles-block', {
	// Block name. Block names must be string that contains a namespace prefix. Example: my-plugin/my-custom-block.
	title: __('latest-articles-block - CGB Block'), // Block title.
	icon: 'shield', // Block icon from Dashicons → https://developer.wordpress.org/resource/dashicons/.
	category: 'common', // Block category — Group blocks together based on common traits E.g. common, formatting, layout widgets, embed.
	keywords: [
		__('latest-articles-block — CGB Block'),
		__('CGB Example'),
		__('create-guten-latest-articles-block'),
	],
	attributes: {
		sectionTitle: {
			type: 'string',
		},
		button: {
			type: 'string',
		},
		buttonLink: {
			type: 'string',
		},
		buttonVisibility: {
			type: 'boolean',
			default: true,
		},
		categories: {
			type: 'object',
		},
		selectedCategory: {
			type: 'string',
		},
		postsPerPage: {
			type: 'string',
		},
		tags: {
			type: 'string',
		},
		selectedTag: {
			type: 'string',
		}
	},

	/**
	 * The edit function describes the structure of your block in the context of the editor.
	 * This represents what the editor will render when the block is used.
	 *
	 * The "edit" property must be a valid function.
	 *
	 * @link https://wordpress.org/gutenberg/handbook/block-api/block-edit-save/
	 *
	 * @param {Object} props Props.
	 * @returns {Mixed} JSX Component.
	 */
	edit: ({attributes, setAttributes}) => {
		// Creates a <p class='wp-block-cgb-latest-articles-block'></p>.

		const {
			sectionTitle,
			button,
			buttonLink,
			categories,
			selectedCategory,
			tags,
			selectedTag,
			buttonVisibility,
			postsPerPage,
		} = attributes;

		function onChangeCategory(e) {
			setAttributes({
				selectedCategory: e.target.value
			})
		}

		function onChangeTag(e) {
			setAttributes({
				selectedTag: e.target.value
			})
		}

		function onChangeTitle(newSectionTitle) {
			setAttributes({
				sectionTitle: newSectionTitle
			})
		}

		function onChangeButton(newButton) {
			setAttributes({
				button: newButton
			})
		}

		function onChangeButtonLink(newButtonLink) {
			setAttributes({
				buttonLink: newButtonLink
			})
		}

		function onChangePostsPerPage(e) {
			setAttributes({
				postsPerPage: e.target.value
			})
		}

		function onChangeButtonVisibility() {
			setAttributes({
				buttonVisibility: !buttonVisibility
			})
		}

		if (!attributes.tags) {
			wp.apiFetch({
				url: '/wp-json/wp/v2/tags'
			}).then(tags => {
				setAttributes({
					tags
				})
			})
		}

		if (!attributes.tags) {
			return 'Loading...';
		}

		if (attributes.tags && attributes.tags.length === 0) {
			return 'No tags found...'
		}

		if (!attributes.categories) {
			wp.apiFetch({
				url: '/wp-json/wp/v2/categories'
			}).then(categories => {
				setAttributes({
					categories
				})
			})
		}

		if (!attributes.categories) {
			return 'Loading...';
		}

		if (attributes.categories && attributes.categories.length === 0) {
			return 'No categories found...'
		}

		return ([
			<InspectorControls style={{marginBottom: '40px'}}>
				<PanelBody title="Button Settings">
					<p><strong>Show Button?</strong></p>
					<ToggleControl
						checked={buttonVisibility}
						onChange={onChangeButtonVisibility}
					/>
					<p><strong>Insert a Button Link</strong></p>
					<TextControl
						value={buttonLink}
						onChange={onChangeButtonLink}
					/>
				</PanelBody>
			</InspectorControls>,
			<div>
				<section id="latest-articles" className="latest-articles">
					<div className="container">
						<div className="headings">
							<RichText
								key="editable"
								tagName="h3"
								placeholder="Your Section Title"
								value={sectionTitle}
								onChange={onChangeTitle}
							/>
							<RichText
								key="editable"
								tagName="a"
								placeholder="Your Button Text"
								value={button}
								onChange={onChangeButton}
							/>
						</div>
					</div>
				</section>
				<label htmlFor="category">
					Select Category
					<select name="category" id="category" onChange={onChangeCategory} onBlur={onChangeCategory} value={selectedCategory}>
						<option value={null}>All Categories</option>
						{categories.map(category => (
							<option key={category.id} value={category.id}>{category.name}</option>
						))}
					</select>
				</label>
				<br/>
				<label htmlFor="tag">
					Select Tag
					<select name="tag" id="tag" onChange={onChangeTag} onBlur={onChangeTag} value={selectedTag}>
						<option value={null}>All Tags</option>
						{tags.map(tag => (
							<option key={tag.id} value={tag.id}>{tag.name}</option>
						))}
					</select>
				</label>
				<br/>
				<label>
					Select Posts Limit
					<input type="text" onChange={onChangePostsPerPage} value={postsPerPage}/>
				</label>
			</div>
		]);
	},

	/**
	 * The save function defines the way in which the different attributes should be combined
	 * into the final markup, which is then serialized by Gutenberg into post_content.
	 *
	 * The "save" property must be specified and must be a valid function.
	 *
	 * @link https://wordpress.org/gutenberg/handbook/block-api/block-edit-save/
	 *
	 * @param {Object} props Props.
	 * @returns {Mixed} JSX Frontend HTML.
	 */
	save: () => {
		return null;
	},
});
