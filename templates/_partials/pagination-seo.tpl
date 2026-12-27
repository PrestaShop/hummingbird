{**
 * For the full copyright and license information, please view the
 * LICENSE.md file that was distributed with this source code.
 *}

{if isset($listing.pagination) && $listing.pagination.should_be_displayed}
    {foreach from=$listing.pagination.pages item="pagination_page"}
        {if $pagination_page.clickable && $pagination_page.type === 'previous'}
            <link rel="prev" href="{$pagination_page.url}">
        {elseif $pagination_page.clickable && $pagination_page.type === 'next' && $pagination_page.page > $listing.pagination.current_page}
            <link rel="next" href="{$pagination_page.url}">
        {/if}
    {/foreach}
{/if}
