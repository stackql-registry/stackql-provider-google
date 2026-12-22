--- 
title: query_templates
hide_title: false
hide_table_of_contents: false
keywords:
  - query_templates
  - analyticshub
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the query_templates resource in the google analyticshub service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>query_templates</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="query_templates" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.analyticshub.query_templates" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_data_exchanges_query_templates_get"
    values={[
        { label: 'projects_locations_data_exchanges_query_templates_get', value: 'projects_locations_data_exchanges_query_templates_get' },
        { label: 'projects_locations_data_exchanges_query_templates_list', value: 'projects_locations_data_exchanges_query_templates_list' }
    ]}
>
<TabItem value="projects_locations_data_exchanges_query_templates_get">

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
    <td>Output only. The resource name of the QueryTemplate. e.g. `projects/myproject/locations/us/dataExchanges/123/queryTemplates/456`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the QueryTemplate was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Short description of the QueryTemplate. The description must not contain Unicode non-characters and C0 and C1 control codes except tabs (HT), new lines (LF), carriage returns (CR), and page breaks (FF). Default value is an empty string. Max length: 2000 bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Human-readable display name of the QueryTemplate. The display name must contain only Unicode letters, numbers (0-9), underscores (_), dashes (-), spaces ( ), ampersands (&) and can't start or end with spaces. Default value is an empty string. Max length: 63 bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="documentation" /></td>
    <td><code>string</code></td>
    <td>Optional. Documentation describing the QueryTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionConfiguration" /></td>
    <td><code>object</code></td>
    <td>Optional. Encryption configuration for the query template. If set, the customer-managed KMS key is used to encrypt the query template definition body. (id: EncryptionConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="primaryContact" /></td>
    <td><code>string</code></td>
    <td>Optional. Email or URL of the primary point of contact of the QueryTemplate. Max Length: 1000 bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="proposer" /></td>
    <td><code>string</code></td>
    <td>Optional. Deprecated: Use `primary_contact` instead. Email or URL of the primary point of contact of the QueryTemplate. Max Length: 1000 bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="routine" /></td>
    <td><code>object</code></td>
    <td>Optional. The routine associated with the QueryTemplate. (id: Routine)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The QueryTemplate lifecycle state. (STATE_UNSPECIFIED, DRAFTED, PENDING, DELETED, APPROVED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the QueryTemplate was last modified.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_data_exchanges_query_templates_list">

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
    <td>Output only. The resource name of the QueryTemplate. e.g. `projects/myproject/locations/us/dataExchanges/123/queryTemplates/456`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the QueryTemplate was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Short description of the QueryTemplate. The description must not contain Unicode non-characters and C0 and C1 control codes except tabs (HT), new lines (LF), carriage returns (CR), and page breaks (FF). Default value is an empty string. Max length: 2000 bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Human-readable display name of the QueryTemplate. The display name must contain only Unicode letters, numbers (0-9), underscores (_), dashes (-), spaces ( ), ampersands (&) and can't start or end with spaces. Default value is an empty string. Max length: 63 bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="documentation" /></td>
    <td><code>string</code></td>
    <td>Optional. Documentation describing the QueryTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionConfiguration" /></td>
    <td><code>object</code></td>
    <td>Optional. Encryption configuration for the query template. If set, the customer-managed KMS key is used to encrypt the query template definition body. (id: EncryptionConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="primaryContact" /></td>
    <td><code>string</code></td>
    <td>Optional. Email or URL of the primary point of contact of the QueryTemplate. Max Length: 1000 bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="proposer" /></td>
    <td><code>string</code></td>
    <td>Optional. Deprecated: Use `primary_contact` instead. Email or URL of the primary point of contact of the QueryTemplate. Max Length: 1000 bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="routine" /></td>
    <td><code>object</code></td>
    <td>Optional. The routine associated with the QueryTemplate. (id: Routine)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The QueryTemplate lifecycle state. (STATE_UNSPECIFIED, DRAFTED, PENDING, DELETED, APPROVED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the QueryTemplate was last modified.</td>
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
    <td><a href="#projects_locations_data_exchanges_query_templates_get"><CopyableCode code="projects_locations_data_exchanges_query_templates_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_exchanges_id"><code>data_exchanges_id</code></a>, <a href="#parameter-query_templates_id"><code>query_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a QueryTemplate</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_exchanges_query_templates_list"><CopyableCode code="projects_locations_data_exchanges_query_templates_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_exchanges_id"><code>data_exchanges_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all QueryTemplates in a given project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_exchanges_query_templates_create"><CopyableCode code="projects_locations_data_exchanges_query_templates_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_exchanges_id"><code>data_exchanges_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-query_template_id"><code>query_template_id</code></a></td>
    <td>Creates a new QueryTemplate</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_exchanges_query_templates_patch"><CopyableCode code="projects_locations_data_exchanges_query_templates_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_exchanges_id"><code>data_exchanges_id</code></a>, <a href="#parameter-query_templates_id"><code>query_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an existing QueryTemplate</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_exchanges_query_templates_delete"><CopyableCode code="projects_locations_data_exchanges_query_templates_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_exchanges_id"><code>data_exchanges_id</code></a>, <a href="#parameter-query_templates_id"><code>query_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a query template.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_exchanges_query_templates_approve"><CopyableCode code="projects_locations_data_exchanges_query_templates_approve" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-dataExchangesId"><code>dataExchangesId</code></a>, <a href="#parameter-queryTemplatesId"><code>queryTemplatesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Approves a query template.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_exchanges_query_templates_submit"><CopyableCode code="projects_locations_data_exchanges_query_templates_submit" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-dataExchangesId"><code>dataExchangesId</code></a>, <a href="#parameter-queryTemplatesId"><code>queryTemplatesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Submits a query template for approval.</td>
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
<tr id="parameter-dataExchangesId">
    <td><CopyableCode code="dataExchangesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-data_exchanges_id">
    <td><CopyableCode code="data_exchanges_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataExchangesId)</td>
</tr>
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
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
<tr id="parameter-queryTemplatesId">
    <td><CopyableCode code="queryTemplatesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-query_templates_id">
    <td><CopyableCode code="query_templates_id" /></td>
    <td><code>string</code></td>
    <td> (wire: queryTemplatesId)</td>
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
<tr id="parameter-query_template_id">
    <td><CopyableCode code="query_template_id" /></td>
    <td><code>string</code></td>
    <td> (wire: queryTemplateId)</td>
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
    defaultValue="projects_locations_data_exchanges_query_templates_get"
    values={[
        { label: 'projects_locations_data_exchanges_query_templates_get', value: 'projects_locations_data_exchanges_query_templates_get' },
        { label: 'projects_locations_data_exchanges_query_templates_list', value: 'projects_locations_data_exchanges_query_templates_list' }
    ]}
>
<TabItem value="projects_locations_data_exchanges_query_templates_get">

Gets a QueryTemplate

```sql
SELECT
name,
createTime,
description,
displayName,
documentation,
encryptionConfiguration,
primaryContact,
proposer,
routine,
state,
updateTime
FROM google.analyticshub.query_templates
WHERE locations_id = '{{ locations_id }}' -- required
AND data_exchanges_id = '{{ data_exchanges_id }}' -- required
AND query_templates_id = '{{ query_templates_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_data_exchanges_query_templates_list">

Lists all QueryTemplates in a given project and location.

```sql
SELECT
name,
createTime,
description,
displayName,
documentation,
encryptionConfiguration,
primaryContact,
proposer,
routine,
state,
updateTime
FROM google.analyticshub.query_templates
WHERE locations_id = '{{ locations_id }}' -- required
AND data_exchanges_id = '{{ data_exchanges_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_data_exchanges_query_templates_create"
    values={[
        { label: 'projects_locations_data_exchanges_query_templates_create', value: 'projects_locations_data_exchanges_query_templates_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_data_exchanges_query_templates_create">

Creates a new QueryTemplate

```sql
INSERT INTO google.analyticshub.query_templates (
data__description,
data__displayName,
data__documentation,
data__encryptionConfiguration,
data__primaryContact,
data__proposer,
data__routine,
locations_id,
data_exchanges_id,
projectsId,
query_template_id
)
SELECT 
'{{ description }}',
'{{ displayName }}',
'{{ documentation }}',
'{{ encryptionConfiguration }}',
'{{ primaryContact }}',
'{{ proposer }}',
'{{ routine }}',
'{{ locations_id }}',
'{{ data_exchanges_id }}',
'{{ projectsId }}',
'{{ query_template_id }}'
RETURNING
name,
createTime,
description,
displayName,
documentation,
encryptionConfiguration,
primaryContact,
proposer,
routine,
state,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: query_templates
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the query_templates resource.
    - name: data_exchanges_id
      value: "{{ data_exchanges_id }}"
      description: Required parameter for the query_templates resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the query_templates resource.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Short description of the QueryTemplate. The description must not contain Unicode non-characters and C0 and C1 control codes except tabs (HT), new lines (LF), carriage returns (CR), and page breaks (FF). Default value is an empty string. Max length: 2000 bytes.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. Human-readable display name of the QueryTemplate. The display name must contain only Unicode letters, numbers (0-9), underscores (_), dashes (-), spaces ( ), ampersands (&) and can't start or end with spaces. Default value is an empty string. Max length: 63 bytes.
    - name: documentation
      value: "{{ documentation }}"
      description: |
        Optional. Documentation describing the QueryTemplate.
    - name: encryptionConfiguration
      description: |
        Optional. Encryption configuration for the query template. If set, the customer-managed KMS key is used to encrypt the query template definition body.
      value:
        kmsKeyName: "{{ kmsKeyName }}"
    - name: primaryContact
      value: "{{ primaryContact }}"
      description: |
        Optional. Email or URL of the primary point of contact of the QueryTemplate. Max Length: 1000 bytes.
    - name: proposer
      value: "{{ proposer }}"
      description: |
        Optional. Deprecated: Use \`primary_contact\` instead. Email or URL of the primary point of contact of the QueryTemplate. Max Length: 1000 bytes.
    - name: routine
      description: |
        Optional. The routine associated with the QueryTemplate.
      value:
        definitionBody: "{{ definitionBody }}"
        routineType: "{{ routineType }}"
    - name: query_template_id
      value: "{{ query_template_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_data_exchanges_query_templates_patch"
    values={[
        { label: 'projects_locations_data_exchanges_query_templates_patch', value: 'projects_locations_data_exchanges_query_templates_patch' }
    ]}
>
<TabItem value="projects_locations_data_exchanges_query_templates_patch">

Updates an existing QueryTemplate

```sql
UPDATE google.analyticshub.query_templates
SET 
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__documentation = '{{ documentation }}',
data__encryptionConfiguration = '{{ encryptionConfiguration }}',
data__primaryContact = '{{ primaryContact }}',
data__proposer = '{{ proposer }}',
data__routine = '{{ routine }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND data_exchanges_id = '{{ data_exchanges_id }}' --required
AND query_templates_id = '{{ query_templates_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
displayName,
documentation,
encryptionConfiguration,
primaryContact,
proposer,
routine,
state,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_data_exchanges_query_templates_delete"
    values={[
        { label: 'projects_locations_data_exchanges_query_templates_delete', value: 'projects_locations_data_exchanges_query_templates_delete' }
    ]}
>
<TabItem value="projects_locations_data_exchanges_query_templates_delete">

Deletes a query template.

```sql
DELETE FROM google.analyticshub.query_templates
WHERE locations_id = '{{ locations_id }}' --required
AND data_exchanges_id = '{{ data_exchanges_id }}' --required
AND query_templates_id = '{{ query_templates_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_data_exchanges_query_templates_approve"
    values={[
        { label: 'projects_locations_data_exchanges_query_templates_approve', value: 'projects_locations_data_exchanges_query_templates_approve' },
        { label: 'projects_locations_data_exchanges_query_templates_submit', value: 'projects_locations_data_exchanges_query_templates_submit' }
    ]}
>
<TabItem value="projects_locations_data_exchanges_query_templates_approve">

Approves a query template.

```sql
EXEC google.analyticshub.query_templates.projects_locations_data_exchanges_query_templates_approve 
@locationsId='{{ locationsId }}' --required, 
@dataExchangesId='{{ dataExchangesId }}' --required, 
@queryTemplatesId='{{ queryTemplatesId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_data_exchanges_query_templates_submit">

Submits a query template for approval.

```sql
EXEC google.analyticshub.query_templates.projects_locations_data_exchanges_query_templates_submit 
@locationsId='{{ locationsId }}' --required, 
@dataExchangesId='{{ dataExchangesId }}' --required, 
@queryTemplatesId='{{ queryTemplatesId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
