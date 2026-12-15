{**
 * For the full copyright and license information, please view the
 * LICENSE.md file that was distributed with this source code.
 *}
{if !empty($page.admin_notifications)}
  {* Match each notification type to its Bootstrap alert and Material icon. *}
  {assign var='styles' value=[
    'success' => ['class' => 'alert-success', 'icon' => 'check_circle'],
    'info' => ['class' => 'alert-info', 'icon' => 'info'],
    'warning' => ['class' => 'alert-warning', 'icon' => 'warning'],
    'error' => ['class' => 'alert-danger', 'icon' => 'error']
  ]}

  {* Messages can contain links. Their producers must escape dynamic values. *}
  {foreach $page.admin_notifications as $notif}
    {assign var='type' value=$notif.type|default:'info'}
    {assign var='style' value=$styles[$type]|default:$styles.info}
    <div class="alert {$style.class} mb-0" role="alert">
      <div class="container">
        <p class="alert-text mb-0">
          <i class="material-icons me-2" aria-hidden="true">{$style.icon}</i>
          {$notif.message nofilter}
        </p>
      </div>
    </div>
  {/foreach}
{/if}
