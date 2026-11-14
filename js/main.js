/**
 * @file plugins/themes/physa/js/main.js
 *
 * Copyright (c) 2014-2021 Simon Fraser University
 * Copyright (c) 2000-2021 John Willinsky
 * Distributed under the GNU GPL v3. For full terms see the file docs/COPYING.
 *
 * @brief Handle JavaScript functionality unique to this theme.
 */
(function($) {

	// Initialize dropdown navigation menus on large screens
	// See bootstrap dropdowns: https://getbootstrap.com/docs/4.0/components/dropdowns/
	if (typeof $.fn.dropdown !== 'undefined') {
		var $nav = $('#navigationPrimary, #navigationUser'),
		$submenus = $('ul', $nav);
		function toggleDropdowns() {
			if (window.innerWidth > 992) {
				$submenus.each(function(i) {
					var id = 'pkpDropdown' + i;
					$(this)
						.addClass('dropdown-menu')
						.attr('aria-labelledby', id);
					$(this).siblings('a')
						.attr('data-toggle', 'dropdown')
						.attr('aria-haspopup', true)
						.attr('aria-expanded', false)
						.attr('id', id)
						.attr('href', '#');
				});
				$('[data-toggle="dropdown"]').dropdown();

			} else {
				$('[data-toggle="dropdown"]').dropdown('dispose');
				$submenus.each(function(i) {
					$(this)
						.removeClass('dropdown-menu')
						.removeAttr('aria-labelledby');
					$(this).siblings('a')
						.removeAttr('data-toggle')
						.removeAttr('aria-haspopup')
						.removeAttr('aria-expanded',)
						.removeAttr('id')
						.attr('href', '#');
				});
			}
		}
		window.onresize = toggleDropdowns;
		$().ready(function() {
			toggleDropdowns();
		});
	}

	// Keep dropdown panels inside the viewport
	// Panels are left-aligned to their parent item by default. When that would
	// push the panel past the right edge (narrow windows, long labels, body
	// clipping via overflow-x: clip), the panel is flipped to right-aligned.
	$('#navigationPrimary').on('mouseenter', 'li', function() {
		var $submenu = $(this).children('ul');
		if (!$submenu.length) {
			return;
		}
		var itemRight = this.getBoundingClientRect().right;
		var menuWidth = $submenu.outerWidth() || 240;
		$(this).toggleClass('dropdown--right', itemRight + menuWidth > window.innerWidth - 8);
	});

	// Add a "Read more" link to the compact announcements on the homepage.
	// OJS only prints the title and date for those, which leaves the cards bare
	// once they are laid out as a row of cards.
	$(function() {
		var $cards = $('.page_index_journal .cmp_announcements .more .obj_announcement_summary');
		if (!$cards.length) {
			return;
		}
		var label = $('.page_index_journal .cmp_announcements .read_more [aria-hidden]').first().text().trim() || 'Read More';
		$cards.each(function() {
			var $card = $(this);
			var href = $card.find('h4 a').attr('href');
			if (!href || $card.children('.read_more').length) {
				return;
			}
			$('<a class="read_more" href="' + href + '"><span aria-hidden="true"></span></a>')
				.find('span').text(label).end()
				.appendTo($card);
		});
	});

	// Toggle nav menu on small screens
	$('.pkp_site_nav_toggle').click(function(e) {
  		$('.pkp_site_nav_menu').toggleClass('pkp_site_nav_menu--isOpen');
  		$('.pkp_site_nav_toggle').toggleClass('pkp_site_nav_toggle--transform');
	});

	// Modify the Chart.js display options used by UsageStats plugin
	document.addEventListener('usageStatsChartOptions.pkp', function(e) {
		e.chartOptions.elements.line.backgroundColor = 'rgba(43, 78, 159, 0.65)';
		e.chartOptions.elements.bar.backgroundColor = 'rgba(165, 102, 28, 0.65)';
	});

	// Toggle display of consent checkboxes in site-wide registration
	var $contextOptinGroup = $('#contextOptinGroup');
	if ($contextOptinGroup.length) {
		var $roles = $contextOptinGroup.find('.roles :checkbox');
		$roles.change(function() {
			var $thisRoles = $(this).closest('.roles');
			if ($thisRoles.find(':checked').length) {
				$thisRoles.siblings('.context_privacy').addClass('context_privacy_visible');
			} else {
				$thisRoles.siblings('.context_privacy').removeClass('context_privacy_visible');
			}
		});
	}

	// Show or hide the reviewer interests field on the registration form
	// when a user has opted to register as a reviewer.
	function reviewerInterestsToggle() {
		var is_checked = false;
		$('#reviewerOptinGroup').find('input').each(function() {
			if ($(this).is(':checked')) {
				is_checked = true;
				return false;
			}
		});
		if (is_checked) {
			$('#reviewerInterests').addClass('is_visible');
		} else {
			$('#reviewerInterests').removeClass('is_visible');
		}
	}

	reviewerInterestsToggle();
	$('#reviewerOptinGroup input').on('click', reviewerInterestsToggle);

	var swiper = new Swiper('.swiper', {
		a11y: {
			prevSlideMessage: pkpPhysaThemeI18N.prevSlide,
			nextSlideMessage: pkpPhysaThemeI18N.nextSlide,
		},
		autoHeight: true,
		navigation: {
			nextEl: '.swiper-button-next',
			prevEl: '.swiper-button-prev',
		},
		pagination: {
			el: '.swiper-pagination',
			type: 'bullets',
		}
	});

})(jQuery);
