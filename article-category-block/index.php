<?php
add_action('plugins_loaded', 'register_article_category_block');

function register_article_category_block()
{
	register_block_type('cgb/article-category-block', [
		'render_callback' => 'render_article_category_block'
	]);
}

function render_article_category_block($attributes)
{
	$selectedCategory = $attributes['selectedCategory'];
	$postsPerPage = $attributes['postsPerPage'];
	$icon = $attributes['icon'];


	$latest_posts = wp_get_recent_posts([
		'numberposts' => $postsPerPage,
		'post_status' => 'publish',
		'category' => $selectedCategory,
	]);

//	echo '<pre>';
//	print_r($attributes['icon']);
//	echo '</pre>';

	$posts_output = '
        	<div class="single-category">
        		<h2 class="section-title title-icon">' . get_cat_name($selectedCategory) . '
        		<img src="' . $icon . '" alt="">
        		</h2>
        		<ul class="category-articles-list">';
	foreach ($latest_posts as $post) {
		$post_id = $post['ID'];
		$posts_output .= '
		<li>
			<p class="normal-text"><a href="' . get_permalink($post_id) . '" class="normal-text">' . get_the_title($post_id) . '</a></p>
		</li>';

	}
	$posts_output .= '
        	</ul>
        </div>';

	return $posts_output;
}




