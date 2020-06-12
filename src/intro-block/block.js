/**
 * BLOCK: intro-block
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
	MediaUpload
} = wp.blockEditor;
const {PanelBody, Button, TextControl} = wp.components;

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
registerBlockType('cgb/intro-block', {
	// Block name. Block names must be string that contains a namespace prefix. Example: my-plugin/my-custom-block.
	title: __('intro-block - CGB Block'), // Block title.
	icon: 'shield', // Block icon from Dashicons → https://developer.wordpress.org/resource/dashicons/.
	category: 'common', // Block category — Group blocks together based on common traits E.g. common, formatting, layout widgets, embed.
	keywords: [
		__('intro-block — CGB Block'),
		__('CGB Example'),
		__('create-guten-intro-block'),
	],
	attributes: {
		titleBlack: {
			type: 'string',
			source: 'html',
			selector: 'span'
		},
		titleColored: {
			type: 'string',
			source: 'html',
			selector: 'strong',
		},
		paragraph: {
			type: 'string',
			source: 'html',
			selector: 'p',
		},
		image: {
			type: 'string',
			default: null,
		},
		buttonLink: {
			type: 'string',
			default: '',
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

		const {
			titleBlack,
			titleColored,
			paragraph,
			image,
			buttonLink,
		} = attributes;

		function onChangeTitleBlack(newTitleBlack) {
			setAttributes({titleBlack: newTitleBlack});
		}

		function onChangeTitleColored(newTitleColored) {
			setAttributes({titleColored: newTitleColored});
		}

		function onChangeParagraph(newParagraph) {
			setAttributes({paragraph: newParagraph});
		}

		function onSelectImage(newImage) {
			setAttributes({image: newImage.sizes.full.url});
		}

		function onChangeButtonLink(newButtonLink) {
			setAttributes({buttonLink: newButtonLink});
		}

		return ([
			<InspectorControls style={{marginBottom: '40px'}}>
				<PanelBody title="Image Settings">
					<p><strong>Select a Image</strong></p>
					<MediaUpload
						onSelect={onSelectImage}
						type="image"
						value={image}
						render={({open}) => (
							<Button onClick={open} icon="upload" className="editor-media-placeholder__button is-button is-default is-large">
								Image
							</Button>
						)}
					/>
				</PanelBody>
				<PanelBody title="Button Settings">
					<p><strong>Insert a Button Link</strong></p>
					<TextControl
						value={buttonLink}
						onChange={onChangeButtonLink}
					/>
				</PanelBody>
			</InspectorControls>,
			<section id="intro" className="wp-block-atoli-intro-block intro">
				<div className="intro-wrapper">
					<div className="container intro-inner">
						<div className="intro-desc">
							<div className="intro-title">
								<RichText
									key="editable"
									tagName="span"
									placeholder="Your Welcome Title"
									value={titleBlack}
									onChange={onChangeTitleBlack}
								/>
								<RichText
									key="editable"
									tagName="strong"
									placeholder="Your Welcome Title Colored"
									value={titleColored}
									onChange={onChangeTitleColored}
								/>
								<RichText
									key="editable"
									tagName="p"
									placeholder="Your Welcome Paragraph"
									value={paragraph}
									onChange={onChangeParagraph}
								/>
								<a className="major-button" href="">Let's begin
									<svg xmlns="http://www.w3.org/2000/svg" width="13.655" height="9.763" viewBox="0 0 13.655 9.763">
										<g id="left-arrow" transform="translate(13.271 0.381) rotate(180)">
											<path id="Path" d="M-4.536,0-5.2.658l3.389,3.372H-13v.938H-1.815L-5.2,8.335-4.536,9,0,4.525Z" transform="rotate(-180)" fill="#05a081" stroke="#05a081" stroke-miterlimit="10" stroke-width="0.542"/>
										</g>
									</svg>
								</a>
							</div>
							<figure className="intro-image"><img className="intro-image-desktop" src={image} alt="intro-image"/></figure>
						</div>
					</div>
				</div>
			</section>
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
	save: ({attributes}) => {
		const {
			titleBlack,
			titleColored,
			paragraph,
			image,
			buttonLink,
		} = attributes;
		return (
			<section id="intro" className="wp-block-atoli-intro-block intro">
				<div className="intro-wrapper">
					<div className="container intro-inner">
						<div className="intro-desc">
							<div className="intro-title"><span>{titleBlack}</span><strong>{titleColored}</strong></div>
							<p className="text-desktop">{paragraph}</p><a className="major-button" href={buttonLink}>Let's begin
							<svg xmlns="http://www.w3.org/2000/svg" width="13.655" height="9.763" viewBox="0 0 13.655 9.763">
								<g id="left-arrow" transform="translate(13.271 0.381) rotate(180)">
									<path id="Path" d="M-4.536,0-5.2.658l3.389,3.372H-13v.938H-1.815L-5.2,8.335-4.536,9,0,4.525Z" transform="rotate(-180)" fill="#05a081" stroke="#05a081" stroke-miterlimit="10" stroke-width="0.542"/>
								</g>
							</svg>
						</a></div>
						<figure className="intro-image"><img className="intro-image-desktop" src={image} alt="intro-image"/></figure>
					</div>
				</div>
			</section>
		);
	}
});
