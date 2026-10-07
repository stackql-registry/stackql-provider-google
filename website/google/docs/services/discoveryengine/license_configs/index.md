--- 
title: license_configs
hide_title: false
hide_table_of_contents: false
keywords:
  - license_configs
  - discoveryengine
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: Query, deploy and manage google resources using SQL
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>license_configs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="license_configs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.discoveryengine.license_configs" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_license_configs_get"
    values={[
        { label: 'projects_locations_license_configs_get', value: 'projects_locations_license_configs_get' },
        { label: 'projects_locations_license_configs_list', value: 'projects_locations_license_configs_list' }
    ]}
>
<TabItem value="projects_locations_license_configs_get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Immutable. Identifier. The fully qualified resource name of the license config. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/licenseConfigs/&#123;license_config&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="autoRenew" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the license config should be auto renewed when it reaches the end date.</td>
</tr>
<tr>
    <td><CopyableCode code="earlyTerminated" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indication of whether the subscription is terminated earlier than the expiration date. This is usually terminated by pipeline once the subscription gets terminated from subsv3.</td>
</tr>
<tr>
    <td><CopyableCode code="earlyTerminationDate" /></td>
    <td><code>object</code></td>
    <td>Output only. The date when the subscription is terminated earlier than the expiration date. (id: GoogleTypeDate)</td>
</tr>
<tr>
    <td><CopyableCode code="endDate" /></td>
    <td><code>object</code></td>
    <td>Optional. The planed end date. (id: GoogleTypeDate)</td>
</tr>
<tr>
    <td><CopyableCode code="freeTrial" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the license config is for free trial.</td>
</tr>
<tr>
    <td><CopyableCode code="geminiBundle" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the license config is for Gemini bundle.</td>
</tr>
<tr>
    <td><CopyableCode code="lastUserUpdateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. Timestamp of the most recent user-initiated update (seat count change or subscription term change). Unlike `update_time`, this field is only stamped when a customer explicitly updates the license (e.g. via the UI), and is not touched by system-driven writes (subscription pipeline, BALC propagation, etc.).</td>
</tr>
<tr>
    <td><CopyableCode code="licenseCount" /></td>
    <td><code>string (int64)</code></td>
    <td>Required. Number of licenses purchased.</td>
</tr>
<tr>
    <td><CopyableCode code="startDate" /></td>
    <td><code>object</code></td>
    <td>Required. The start date. (id: GoogleTypeDate)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the license config. (STATE_UNSPECIFIED, ACTIVE, EXPIRED, NOT_STARTED, WITHDRAWN, DEACTIVATING)</td>
</tr>
<tr>
    <td><CopyableCode code="subscriptionTerm" /></td>
    <td><code>string</code></td>
    <td>Required. Subscription term. (SUBSCRIPTION_TERM_UNSPECIFIED, SUBSCRIPTION_TERM_ONE_MONTH, SUBSCRIPTION_TERM_ONE_YEAR, SUBSCRIPTION_TERM_THREE_YEARS, SUBSCRIPTION_TERM_CUSTOM)</td>
</tr>
<tr>
    <td><CopyableCode code="subscriptionTier" /></td>
    <td><code>string</code></td>
    <td>Required. Subscription tier information for the license config. (SUBSCRIPTION_TIER_UNSPECIFIED, SUBSCRIPTION_TIER_SEARCH, SUBSCRIPTION_TIER_SEARCH_AND_ASSISTANT, SUBSCRIPTION_TIER_NOTEBOOK_LM, SUBSCRIPTION_TIER_FRONTLINE_WORKER, SUBSCRIPTION_TIER_AGENTSPACE_STARTER, SUBSCRIPTION_TIER_AGENTSPACE_BUSINESS, SUBSCRIPTION_TIER_ENTERPRISE, SUBSCRIPTION_TIER_ENTERPRISE_EMERGING, SUBSCRIPTION_TIER_EDU, SUBSCRIPTION_TIER_EDU_PRO, SUBSCRIPTION_TIER_EDU_EMERGING, SUBSCRIPTION_TIER_EDU_PRO_EMERGING, SUBSCRIPTION_TIER_FRONTLINE_STARTER, SUBSCRIPTION_TIER_CONSUMPTION_ONLY, SUBSCRIPTION_TIER_EDU_GOV_EMERGING)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_license_configs_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Immutable. Identifier. The fully qualified resource name of the license config. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/licenseConfigs/&#123;license_config&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="autoRenew" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the license config should be auto renewed when it reaches the end date.</td>
</tr>
<tr>
    <td><CopyableCode code="earlyTerminated" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indication of whether the subscription is terminated earlier than the expiration date. This is usually terminated by pipeline once the subscription gets terminated from subsv3.</td>
</tr>
<tr>
    <td><CopyableCode code="earlyTerminationDate" /></td>
    <td><code>object</code></td>
    <td>Output only. The date when the subscription is terminated earlier than the expiration date. (id: GoogleTypeDate)</td>
</tr>
<tr>
    <td><CopyableCode code="endDate" /></td>
    <td><code>object</code></td>
    <td>Optional. The planed end date. (id: GoogleTypeDate)</td>
</tr>
<tr>
    <td><CopyableCode code="freeTrial" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the license config is for free trial.</td>
</tr>
<tr>
    <td><CopyableCode code="geminiBundle" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the license config is for Gemini bundle.</td>
</tr>
<tr>
    <td><CopyableCode code="lastUserUpdateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. Timestamp of the most recent user-initiated update (seat count change or subscription term change). Unlike `update_time`, this field is only stamped when a customer explicitly updates the license (e.g. via the UI), and is not touched by system-driven writes (subscription pipeline, BALC propagation, etc.).</td>
</tr>
<tr>
    <td><CopyableCode code="licenseCount" /></td>
    <td><code>string (int64)</code></td>
    <td>Required. Number of licenses purchased.</td>
</tr>
<tr>
    <td><CopyableCode code="startDate" /></td>
    <td><code>object</code></td>
    <td>Required. The start date. (id: GoogleTypeDate)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the license config. (STATE_UNSPECIFIED, ACTIVE, EXPIRED, NOT_STARTED, WITHDRAWN, DEACTIVATING)</td>
</tr>
<tr>
    <td><CopyableCode code="subscriptionTerm" /></td>
    <td><code>string</code></td>
    <td>Required. Subscription term. (SUBSCRIPTION_TERM_UNSPECIFIED, SUBSCRIPTION_TERM_ONE_MONTH, SUBSCRIPTION_TERM_ONE_YEAR, SUBSCRIPTION_TERM_THREE_YEARS, SUBSCRIPTION_TERM_CUSTOM)</td>
</tr>
<tr>
    <td><CopyableCode code="subscriptionTier" /></td>
    <td><code>string</code></td>
    <td>Required. Subscription tier information for the license config. (SUBSCRIPTION_TIER_UNSPECIFIED, SUBSCRIPTION_TIER_SEARCH, SUBSCRIPTION_TIER_SEARCH_AND_ASSISTANT, SUBSCRIPTION_TIER_NOTEBOOK_LM, SUBSCRIPTION_TIER_FRONTLINE_WORKER, SUBSCRIPTION_TIER_AGENTSPACE_STARTER, SUBSCRIPTION_TIER_AGENTSPACE_BUSINESS, SUBSCRIPTION_TIER_ENTERPRISE, SUBSCRIPTION_TIER_ENTERPRISE_EMERGING, SUBSCRIPTION_TIER_EDU, SUBSCRIPTION_TIER_EDU_PRO, SUBSCRIPTION_TIER_EDU_EMERGING, SUBSCRIPTION_TIER_EDU_PRO_EMERGING, SUBSCRIPTION_TIER_FRONTLINE_STARTER, SUBSCRIPTION_TIER_CONSUMPTION_ONLY, SUBSCRIPTION_TIER_EDU_GOV_EMERGING)</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#projects_locations_license_configs_get"><CopyableCode code="projects_locations_license_configs_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-license_configs_id"><code>license_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a LicenseConfig.</td>
</tr>
<tr>
    <td><a href="#projects_locations_license_configs_list"><CopyableCode code="projects_locations_license_configs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all the LicenseConfigs associated with the project.</td>
</tr>
<tr>
    <td><a href="#projects_locations_license_configs_create"><CopyableCode code="projects_locations_license_configs_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-license_config_id"><code>license_config_id</code></a></td>
    <td>Creates a LicenseConfig This method should only be used for creating NotebookLm licenses or Gemini Enterprise free trial licenses.</td>
</tr>
<tr>
    <td><a href="#projects_locations_license_configs_patch"><CopyableCode code="projects_locations_license_configs_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-license_configs_id"><code>license_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the LicenseConfig</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-license_configs_id">
    <td><CopyableCode code="license_configs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: licenseConfigsId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-license_config_id">
    <td><CopyableCode code="license_config_id" /></td>
    <td><code>string</code></td>
    <td> (wire: licenseConfigId)</td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_license_configs_get"
    values={[
        { label: 'projects_locations_license_configs_get', value: 'projects_locations_license_configs_get' },
        { label: 'projects_locations_license_configs_list', value: 'projects_locations_license_configs_list' }
    ]}
>
<TabItem value="projects_locations_license_configs_get">

Gets a LicenseConfig.

```sql
SELECT
name,
autoRenew,
earlyTerminated,
earlyTerminationDate,
endDate,
freeTrial,
geminiBundle,
lastUserUpdateTime,
licenseCount,
startDate,
state,
subscriptionTerm,
subscriptionTier
FROM google.discoveryengine.license_configs
WHERE locations_id = '{{ locations_id }}' -- required
AND license_configs_id = '{{ license_configs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_license_configs_list">

Lists all the LicenseConfigs associated with the project.

```sql
SELECT
name,
autoRenew,
earlyTerminated,
earlyTerminationDate,
endDate,
freeTrial,
geminiBundle,
lastUserUpdateTime,
licenseCount,
startDate,
state,
subscriptionTerm,
subscriptionTier
FROM google.discoveryengine.license_configs
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_license_configs_create"
    values={[
        { label: 'projects_locations_license_configs_create', value: 'projects_locations_license_configs_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_license_configs_create">

Creates a LicenseConfig This method should only be used for creating NotebookLm licenses or Gemini Enterprise free trial licenses.

```sql
INSERT INTO google.discoveryengine.license_configs (
data__autoRenew,
data__endDate,
data__freeTrial,
data__lastUserUpdateTime,
data__licenseCount,
data__name,
data__startDate,
data__subscriptionTerm,
data__subscriptionTier,
locations_id,
projectsId,
license_config_id
)
SELECT 
{{ autoRenew }},
'{{ endDate }}',
{{ freeTrial }},
'{{ lastUserUpdateTime }}',
'{{ licenseCount }}',
'{{ name }}',
'{{ startDate }}',
'{{ subscriptionTerm }}',
'{{ subscriptionTier }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ license_config_id }}'
RETURNING
name,
autoRenew,
earlyTerminated,
earlyTerminationDate,
endDate,
freeTrial,
geminiBundle,
lastUserUpdateTime,
licenseCount,
startDate,
state,
subscriptionTerm,
subscriptionTier
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: license_configs
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the license_configs resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the license_configs resource.
    - name: autoRenew
      value: {{ autoRenew }}
      description: |
        Optional. Whether the license config should be auto renewed when it reaches the end date.
    - name: endDate
      description: |
        Optional. The planed end date.
      value:
        day: {{ day }}
        month: {{ month }}
        year: {{ year }}
    - name: freeTrial
      value: {{ freeTrial }}
      description: |
        Optional. Whether the license config is for free trial.
    - name: lastUserUpdateTime
      value: "{{ lastUserUpdateTime }}"
      description: |
        Optional. Timestamp of the most recent user-initiated update (seat count change or subscription term change). Unlike \`update_time\`, this field is only stamped when a customer explicitly updates the license (e.g. via the UI), and is not touched by system-driven writes (subscription pipeline, BALC propagation, etc.).
    - name: licenseCount
      value: "{{ licenseCount }}"
      description: |
        Required. Number of licenses purchased.
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. Identifier. The fully qualified resource name of the license config. Format: \`projects/{project}/locations/{location}/licenseConfigs/{license_config}\`
    - name: startDate
      description: |
        Required. The start date.
      value:
        day: {{ day }}
        month: {{ month }}
        year: {{ year }}
    - name: subscriptionTerm
      value: "{{ subscriptionTerm }}"
      description: |
        Required. Subscription term.
      valid_values: ['SUBSCRIPTION_TERM_UNSPECIFIED', 'SUBSCRIPTION_TERM_ONE_MONTH', 'SUBSCRIPTION_TERM_ONE_YEAR', 'SUBSCRIPTION_TERM_THREE_YEARS', 'SUBSCRIPTION_TERM_CUSTOM']
    - name: subscriptionTier
      value: "{{ subscriptionTier }}"
      description: |
        Required. Subscription tier information for the license config.
      valid_values: ['SUBSCRIPTION_TIER_UNSPECIFIED', 'SUBSCRIPTION_TIER_SEARCH', 'SUBSCRIPTION_TIER_SEARCH_AND_ASSISTANT', 'SUBSCRIPTION_TIER_NOTEBOOK_LM', 'SUBSCRIPTION_TIER_FRONTLINE_WORKER', 'SUBSCRIPTION_TIER_AGENTSPACE_STARTER', 'SUBSCRIPTION_TIER_AGENTSPACE_BUSINESS', 'SUBSCRIPTION_TIER_ENTERPRISE', 'SUBSCRIPTION_TIER_ENTERPRISE_EMERGING', 'SUBSCRIPTION_TIER_EDU', 'SUBSCRIPTION_TIER_EDU_PRO', 'SUBSCRIPTION_TIER_EDU_EMERGING', 'SUBSCRIPTION_TIER_EDU_PRO_EMERGING', 'SUBSCRIPTION_TIER_FRONTLINE_STARTER', 'SUBSCRIPTION_TIER_CONSUMPTION_ONLY', 'SUBSCRIPTION_TIER_EDU_GOV_EMERGING']
    - name: license_config_id
      value: "{{ license_config_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_license_configs_patch"
    values={[
        { label: 'projects_locations_license_configs_patch', value: 'projects_locations_license_configs_patch' }
    ]}
>
<TabItem value="projects_locations_license_configs_patch">

Updates the LicenseConfig

```sql
UPDATE google.discoveryengine.license_configs
SET 
data__autoRenew = {{ autoRenew }},
data__endDate = '{{ endDate }}',
data__freeTrial = {{ freeTrial }},
data__lastUserUpdateTime = '{{ lastUserUpdateTime }}',
data__licenseCount = '{{ licenseCount }}',
data__name = '{{ name }}',
data__startDate = '{{ startDate }}',
data__subscriptionTerm = '{{ subscriptionTerm }}',
data__subscriptionTier = '{{ subscriptionTier }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND license_configs_id = '{{ license_configs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
autoRenew,
earlyTerminated,
earlyTerminationDate,
endDate,
freeTrial,
geminiBundle,
lastUserUpdateTime,
licenseCount,
startDate,
state,
subscriptionTerm,
subscriptionTier;
```
</TabItem>
</Tabs>
