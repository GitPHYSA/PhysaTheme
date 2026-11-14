/**
 * @file plugins/themes/physa/js/physa.js
 *
 * PHYSA theme enhancements: footer credit removal and archive filters.
 */
(function () {
	'use strict';

	var MONTH_NAMES = [
		'January', 'February', 'March', 'April', 'May', 'June',
		'July', 'August', 'September', 'October', 'November', 'December'
	];

	function removePlatformCredit() {
		var links = document.querySelectorAll('.pkp_footer_content a[href*="aboutThisPublishingSystem"]');
		for (var i = 0; i < links.length; i++) {
			var link = links[i];
			var paragraph = link.parentNode;
			if (paragraph && paragraph.tagName === 'P' && paragraph.parentNode) {
				paragraph.parentNode.removeChild(paragraph);
			} else if (link.parentNode) {
				link.parentNode.removeChild(link);
			}
		}

		var brand = document.querySelector('.pkp_brand_footer');
		if (brand) {
			brand.style.display = 'none';
		}
	}

	function makeSelect(id, labelText, allLabel, options, formatter) {
		var wrap = document.createElement('div');
		wrap.className = 'physa_archive_filter';

		var label = document.createElement('label');
		label.setAttribute('for', id);
		label.textContent = labelText;

		var select = document.createElement('select');
		select.id = id;

		var all = document.createElement('option');
		all.value = '';
		all.textContent = allLabel;
		select.appendChild(all);

		for (var i = 0; i < options.length; i++) {
			var option = document.createElement('option');
			option.value = options[i];
			option.textContent = formatter ? formatter(options[i]) : options[i];
			select.appendChild(option);
		}

		wrap.appendChild(label);
		wrap.appendChild(select);

		return { wrap: wrap, select: select };
	}

	function setupArchiveFilters() {
		var page = document.querySelector('.page_issue_archive');
		if (!page) {
			return;
		}

		var list = page.querySelector('.issues_archive');
		if (!list) {
			return;
		}

		var items = [];
		var children = list.children;
		for (var i = 0; i < children.length; i++) {
			var li = children[i];
			var summary = li.querySelector('.obj_issue_summary');
			if (!summary) {
				continue;
			}

			var published = summary.getAttribute('data-published') || '';
			var match = published.match(/(\d{4})-(\d{1,2})/);
			var year = match ? match[1] : '';
			var month = match ? String(parseInt(match[2], 10)) : '';

			if (!year) {
				var title = summary.querySelector('.title');
				var titleMatch = title ? title.textContent.match(/\((\d{4})\)/) : null;
				year = titleMatch ? titleMatch[1] : '';
			}

			items.push({ el: li, year: year, month: month });
		}

		if (!items.length) {
			return;
		}

		var years = [];
		var months = [];
		for (var j = 0; j < items.length; j++) {
			if (items[j].year && years.indexOf(items[j].year) === -1) {
				years.push(items[j].year);
			}
			if (items[j].month && months.indexOf(items[j].month) === -1) {
				months.push(items[j].month);
			}
		}

		if (!years.length) {
			return;
		}

		years.sort(function (a, b) { return parseInt(b, 10) - parseInt(a, 10); });
		months.sort(function (a, b) { return parseInt(a, 10) - parseInt(b, 10); });

		var yearControl = makeSelect('physa_archive_year', 'Year', 'All years', years);
		var monthControl = makeSelect(
			'physa_archive_month',
			'Month',
			'All months',
			months,
			function (value) { return MONTH_NAMES[parseInt(value, 10) - 1] || value; }
		);

		var bar = document.createElement('div');
		bar.className = 'physa_archive_filters';
		bar.setAttribute('role', 'group');
		bar.setAttribute('aria-label', 'Filter issues by date');
		bar.appendChild(yearControl.wrap);

		if (months.length) {
			bar.appendChild(monthControl.wrap);
		}

		var reset = document.createElement('button');
		reset.type = 'button';
		reset.className = 'physa_archive_reset';
		reset.textContent = 'Reset';
		bar.appendChild(reset);

		var count = document.createElement('span');
		count.className = 'physa_archive_count';
		count.setAttribute('aria-live', 'polite');
		bar.appendChild(count);

		list.parentNode.insertBefore(bar, list);
		page.classList.add('has-physa-filters');

		var empty = document.createElement('p');
		empty.className = 'physa_archive_empty';
		empty.textContent = 'No issues match the selected filters.';
		empty.hidden = true;
		list.parentNode.insertBefore(empty, list.nextSibling);

		function applyFilters() {
			var year = yearControl.select.value;
			var month = monthControl.select.value;
			var shown = 0;

			for (var k = 0; k < items.length; k++) {
				var item = items[k];
				var visible = (!year || item.year === year) && (!month || item.month === month);
				item.el.hidden = !visible;
				if (visible) {
					shown++;
				}
			}

			count.textContent = 'Showing ' + shown + ' of ' + items.length + ' issues';
			empty.hidden = shown !== 0;

			var query = [];
			if (year) {
				query.push('year=' + encodeURIComponent(year));
			}
			if (month) {
				query.push('month=' + encodeURIComponent(month));
			}
			var url = window.location.pathname + (query.length ? '?' + query.join('&') : '');
			window.history.replaceState({}, '', url);
		}

		function resetFilters() {
			yearControl.select.value = '';
			monthControl.select.value = '';
			applyFilters();
		}

		yearControl.select.addEventListener('change', applyFilters);
		monthControl.select.addEventListener('change', applyFilters);
		reset.addEventListener('click', resetFilters);

		var params = new URLSearchParams(window.location.search);
		var initialYear = params.get('year');
		var initialMonth = params.get('month');
		if (initialYear && years.indexOf(initialYear) !== -1) {
			yearControl.select.value = initialYear;
		}
		if (initialMonth && months.indexOf(initialMonth) !== -1) {
			monthControl.select.value = initialMonth;
		}

		applyFilters();
	}

	function init() {
		removePlatformCredit();
		setupArchiveFilters();
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}
})();
