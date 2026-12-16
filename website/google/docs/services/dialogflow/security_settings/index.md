--- 
title: security_settings
hide_title: false
hide_table_of_contents: false
keywords:
  - security_settings
  - dialogflow
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the security_settings resource in the google dialogflow service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>security_settings</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="security_settings" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dialogflow.security_settings" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_security_settings_get"
    values={[
        { label: 'projects_locations_security_settings_get', value: 'projects_locations_security_settings_get' },
        { label: 'projects_locations_security_settings_list', value: 'projects_locations_security_settings_list' }
    ]}
>
<TabItem value="projects_locations_security_settings_get">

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
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="audioExportSettings" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3SecuritySettingsAudioExportSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="deidentifyTemplate" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="insightsExportSettings" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3SecuritySettingsInsightsExportSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="inspectTemplate" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="purgeDataTypes" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="redactionScope" /></td>
    <td><code>string</code></td>
    <td> (REDACTION_SCOPE_UNSPECIFIED, REDACT_DISK_STORAGE)</td>
</tr>
<tr>
    <td><CopyableCode code="redactionStrategy" /></td>
    <td><code>string</code></td>
    <td> (REDACTION_STRATEGY_UNSPECIFIED, REDACT_WITH_SERVICE)</td>
</tr>
<tr>
    <td><CopyableCode code="retentionStrategy" /></td>
    <td><code>string</code></td>
    <td> (RETENTION_STRATEGY_UNSPECIFIED, REMOVE_AFTER_CONVERSATION)</td>
</tr>
<tr>
    <td><CopyableCode code="retentionWindowDays" /></td>
    <td><code>integer (int32)</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_security_settings_list">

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
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="audioExportSettings" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3SecuritySettingsAudioExportSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="deidentifyTemplate" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="insightsExportSettings" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3SecuritySettingsInsightsExportSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="inspectTemplate" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="purgeDataTypes" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="redactionScope" /></td>
    <td><code>string</code></td>
    <td> (REDACTION_SCOPE_UNSPECIFIED, REDACT_DISK_STORAGE)</td>
</tr>
<tr>
    <td><CopyableCode code="redactionStrategy" /></td>
    <td><code>string</code></td>
    <td> (REDACTION_STRATEGY_UNSPECIFIED, REDACT_WITH_SERVICE)</td>
</tr>
<tr>
    <td><CopyableCode code="retentionStrategy" /></td>
    <td><code>string</code></td>
    <td> (RETENTION_STRATEGY_UNSPECIFIED, REMOVE_AFTER_CONVERSATION)</td>
</tr>
<tr>
    <td><CopyableCode code="retentionWindowDays" /></td>
    <td><code>integer (int32)</code></td>
    <td></td>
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
    <td><a href="#projects_locations_security_settings_get"><CopyableCode code="projects_locations_security_settings_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-security_settings_id"><code>security_settings_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_security_settings_list"><CopyableCode code="projects_locations_security_settings_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_security_settings_create"><CopyableCode code="projects_locations_security_settings_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_security_settings_patch"><CopyableCode code="projects_locations_security_settings_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-security_settings_id"><code>security_settings_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_security_settings_delete"><CopyableCode code="projects_locations_security_settings_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-security_settings_id"><code>security_settings_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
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
<tr id="parameter-security_settings_id">
    <td><CopyableCode code="security_settings_id" /></td>
    <td><code>string</code></td>
    <td> (wire: securitySettingsId)</td>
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
    defaultValue="projects_locations_security_settings_get"
    values={[
        { label: 'projects_locations_security_settings_get', value: 'projects_locations_security_settings_get' },
        { label: 'projects_locations_security_settings_list', value: 'projects_locations_security_settings_list' }
    ]}
>
<TabItem value="projects_locations_security_settings_get">

Successful response

```sql
SELECT
name,
audioExportSettings,
deidentifyTemplate,
displayName,
insightsExportSettings,
inspectTemplate,
purgeDataTypes,
redactionScope,
redactionStrategy,
retentionStrategy,
retentionWindowDays
FROM google.dialogflow.security_settings
WHERE locations_id = '{{ locations_id }}' -- required
AND security_settings_id = '{{ security_settings_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_security_settings_list">

Successful response

```sql
SELECT
name,
audioExportSettings,
deidentifyTemplate,
displayName,
insightsExportSettings,
inspectTemplate,
purgeDataTypes,
redactionScope,
redactionStrategy,
retentionStrategy,
retentionWindowDays
FROM google.dialogflow.security_settings
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_security_settings_create"
    values={[
        { label: 'projects_locations_security_settings_create', value: 'projects_locations_security_settings_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_security_settings_create">

No description available.

```sql
INSERT INTO google.dialogflow.security_settings (
data__audioExportSettings,
data__deidentifyTemplate,
data__displayName,
data__insightsExportSettings,
data__inspectTemplate,
data__name,
data__purgeDataTypes,
data__redactionScope,
data__redactionStrategy,
data__retentionStrategy,
data__retentionWindowDays,
locations_id,
projectsId
)
SELECT 
'{{ audioExportSettings }}',
'{{ deidentifyTemplate }}',
'{{ displayName }}',
'{{ insightsExportSettings }}',
'{{ inspectTemplate }}',
'{{ name }}',
'{{ purgeDataTypes }}',
'{{ redactionScope }}',
'{{ redactionStrategy }}',
'{{ retentionStrategy }}',
{{ retentionWindowDays }},
'{{ locations_id }}',
'{{ projectsId }}'
RETURNING
name,
audioExportSettings,
deidentifyTemplate,
displayName,
insightsExportSettings,
inspectTemplate,
purgeDataTypes,
redactionScope,
redactionStrategy,
retentionStrategy,
retentionWindowDays
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: security_settings
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the security_settings resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the security_settings resource.
    - name: audioExportSettings
      value:
        audioExportPattern: "{{ audioExportPattern }}"
        audioFormat: "{{ audioFormat }}"
        enableAudioRedaction: {{ enableAudioRedaction }}
        gcsBucket: "{{ gcsBucket }}"
        storeTtsAudio: {{ storeTtsAudio }}
    - name: deidentifyTemplate
      value: "{{ deidentifyTemplate }}"
    - name: displayName
      value: "{{ displayName }}"
    - name: insightsExportSettings
      value:
        enableInsightsExport: {{ enableInsightsExport }}
    - name: inspectTemplate
      value: "{{ inspectTemplate }}"
    - name: name
      value: "{{ name }}"
    - name: purgeDataTypes
      value:
        - "{{ purgeDataTypes }}"
    - name: redactionScope
      value: "{{ redactionScope }}"
      valid_values: ['REDACTION_SCOPE_UNSPECIFIED', 'REDACT_DISK_STORAGE']
    - name: redactionStrategy
      value: "{{ redactionStrategy }}"
      valid_values: ['REDACTION_STRATEGY_UNSPECIFIED', 'REDACT_WITH_SERVICE']
    - name: retentionStrategy
      value: "{{ retentionStrategy }}"
      valid_values: ['RETENTION_STRATEGY_UNSPECIFIED', 'REMOVE_AFTER_CONVERSATION']
    - name: retentionWindowDays
      value: {{ retentionWindowDays }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_security_settings_patch"
    values={[
        { label: 'projects_locations_security_settings_patch', value: 'projects_locations_security_settings_patch' }
    ]}
>
<TabItem value="projects_locations_security_settings_patch">

No description available.

```sql
UPDATE google.dialogflow.security_settings
SET 
data__audioExportSettings = '{{ audioExportSettings }}',
data__deidentifyTemplate = '{{ deidentifyTemplate }}',
data__displayName = '{{ displayName }}',
data__insightsExportSettings = '{{ insightsExportSettings }}',
data__inspectTemplate = '{{ inspectTemplate }}',
data__name = '{{ name }}',
data__purgeDataTypes = '{{ purgeDataTypes }}',
data__redactionScope = '{{ redactionScope }}',
data__redactionStrategy = '{{ redactionStrategy }}',
data__retentionStrategy = '{{ retentionStrategy }}',
data__retentionWindowDays = {{ retentionWindowDays }}
WHERE 
locations_id = '{{ locations_id }}' --required
AND security_settings_id = '{{ security_settings_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
audioExportSettings,
deidentifyTemplate,
displayName,
insightsExportSettings,
inspectTemplate,
purgeDataTypes,
redactionScope,
redactionStrategy,
retentionStrategy,
retentionWindowDays;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_security_settings_delete"
    values={[
        { label: 'projects_locations_security_settings_delete', value: 'projects_locations_security_settings_delete' }
    ]}
>
<TabItem value="projects_locations_security_settings_delete">

No description available.

```sql
DELETE FROM google.dialogflow.security_settings
WHERE locations_id = '{{ locations_id }}' --required
AND security_settings_id = '{{ security_settings_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
