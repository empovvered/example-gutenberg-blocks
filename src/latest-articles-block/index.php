<?php
add_action('plugins_loaded', 'register_latest_post_block');

function register_latest_post_block()
{
	register_block_type('cgb/latest-articles-block', [
		'render_callback' => 'render_latest_post_block'
	]);
}

function render_latest_post_block($attributes)
{


	$selectedCategory = $attributes['selectedCategory'];
	$selectedTag = $attributes['selectedTag'];
	$postsPerPage = $attributes['postsPerPage'];
	$showButton = $attributes['buttonVisibility'];


	$latest_posts = wp_get_recent_posts([
		'numberposts' => $postsPerPage,
		'post_status' => 'publish',
		'category' => $selectedCategory,
		'tag_id' => $selectedTag
	]);

//	echo '<pre>';
//	print_r($attributes);
//	echo '</pre>';

	$latest_post = $latest_posts[0];
	$latest_post_id = $latest_post['ID'];

	$posts_output = '
	<section id="latest-articles" class="latest-articles">
			<div class="container">
				<div class="headings">
					<h3 class="section-title">' . $attributes['sectionTitle'] . '</h3>';
	if ($showButton === null) {
		$posts_output .= '<a href="' . $attributes['buttonLink'] . '" class="major-button minor-button">' . $attributes['button'] . '
						<svg xmlns="http://www.w3.org/2000/svg" width="13.655" height="9.763" viewBox="0 0 13.655 9.763">
							<g id="left-arrow" transform="translate(13.271 0.381) rotate(180)">
								<path id="Path" d="M-4.536,0-5.2.658l3.389,3.372H-13v.938H-1.815L-5.2,8.335-4.536,9,0,4.525Z" transform="rotate(-180)" fill="#05a081" stroke="#05a081" stroke-miterlimit="10" stroke-width="0.542"/>
							</g>
						</svg>
					</a>';
	}
	$posts_output .= '</div>
			</div>
		<div class="container latest-articles-inner">
		<article class="featured-article">
			<a href="' . get_permalink($latest_post_id) . '" class="featured-article-link"><img class="featured-article-img" src="' . get_the_post_thumbnail_url($latest_post_id) . '" alt="featured-article"></a>
			<div class="article-caption">
				<a href="' . get_permalink($latest_post_id) . '" class="featured-article-title text-underline">
					<h3>' . get_the_title($latest_post_id) . '</h3>
				</a>
				<p class="paragraph">' . get_the_excerpt($latest_post_id) . '</p>
				<div class="article-info caption-secondary">
					<span class="article-date">' . get_the_date('d M', $latest_post_id) . '</span>
					<span class="reading-time">12 min czytania</span>
					<span class="comments">' . get_comments_number($latest_post_id) . '</span>
				</div>
			</div>
			<div class="featured-article-outline"></div>
		</article>
		<div class="articles-list">
			<ul class="articles-list-inner">';
	$counter = 0;
	foreach ($latest_posts as $post) {
		$counter++;
		if ($counter == 1)
			continue;
		$post_id = $post['ID'];
		$posts_output .= '
		<li>
			<article class="single-article single-article-desktop">
				<a class="single-article-img" href="' . get_permalink($post_id) . '">
					<img src="' . get_the_post_thumbnail_url($post_id) . '" alt="article-min">
				</a>
				<div class="single-article-caption">
					<a href="' . get_permalink($post_id) . '" class="single-article-title">
						<h4>' . get_the_title($post_id) . '</h4>
					</a>
					<p class="paragraph">' . get_the_excerpt($post_id) . '</p>
					<div class="article-info caption-secondary">
						<span class="article-date">' . get_the_date('d M', $latest_post_id) . '</span>
						<span class="reading-time">30 min czytania</span>
						<span class="comments">' . get_comments_number($post_id) . '</span>
					</div>
				</div>
			</article>
			<article class="single-article single-article-mobile">
				<a class="single-article-img" href="' . get_permalink($post_id) . '">
					<img src="' . get_the_post_thumbnail_url($post_id) . '" alt="article-min">
					<a href="' . get_permalink($post_id) . '"><h4 class="single-article-title">' . get_the_title($post_id) . '</h4></a>
				</a>
				<div class="single-article-caption">
					<p class="paragraph">' . get_the_excerpt($post_id) . '</p>
					<div class="article-info caption-secondary">
						<span class="article-date">' . get_the_date('d M', $latest_post_id) . '</span>
						<span class="reading-time">30 min czytania</span>
						<span class="comments">' . get_comments_number($post_id) . '</span>
					</div>
				</div>
			</article>
		</li>';

	}
	$posts_output .= '
				</ul>
			</div>
			<a href="' . $attributes['buttonLink'] . '" class="major-button minor-button">' . $attributes['button'] . '
				<svg xmlns="http://www.w3.org/2000/svg" width="13.655" height="9.763" viewBox="0 0 13.655 9.763">
					<g id="left-arrow" transform="translate(13.271 0.381) rotate(180)">
						<path id="Path" d="M-4.536,0-5.2.658l3.389,3.372H-13v.938H-1.815L-5.2,8.335-4.536,9,0,4.525Z" transform="rotate(-180)" fill="#05a081" stroke="#05a081" stroke-miterlimit="10" stroke-width="0.542"/>
					</g>
				</svg>
			</a>
		</div>
	</section>';

	return $posts_output;
}




