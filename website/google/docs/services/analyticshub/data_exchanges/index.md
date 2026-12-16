--- 
title: data_exchanges
hide_title: false
hide_table_of_contents: false
keywords:
  - data_exchanges
  - analyticshub
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the data_exchanges resource in the google analyticshub service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>data_exchanges</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="data_exchanges" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.analyticshub.data_exchanges" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_data_exchanges_get"
    values={[
        { label: 'projects_locations_data_exchanges_get', value: 'projects_locations_data_exchanges_get' },
        { label: 'organizations_locations_data_exchanges_list', value: 'organizations_locations_data_exchanges_list' },
        { label: 'projects_locations_data_exchanges_list', value: 'projects_locations_data_exchanges_list' }
    ]}
>
<TabItem value="projects_locations_data_exchanges_get">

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
    <td>Output only. The resource name of the data exchange. e.g. `projects/myproject/locations/us/dataExchanges/123`.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the data exchange. The description must not contain Unicode non-characters as well as C0 and C1 control codes except tabs (HT), new lines (LF), carriage returns (CR), and page breaks (FF). Default value is an empty string. Max length: 2000 bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="discoveryType" /></td>
    <td><code>string</code></td>
    <td>Optional. Type of discovery on the discovery page for all the listings under this exchange. Updating this field also updates (overwrites) the discovery_type field for all the listings under this exchange. (DISCOVERY_TYPE_UNSPECIFIED, DISCOVERY_TYPE_PRIVATE, DISCOVERY_TYPE_PUBLIC)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Human-readable display name of the data exchange. The display name must contain only Unicode letters, numbers (0-9), underscores (_), dashes (-), spaces ( ), ampersands (&) and must not start or end with spaces. Default value is an empty string. Max length: 63 bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="documentation" /></td>
    <td><code>string</code></td>
    <td>Optional. Documentation describing the data exchange.</td>
</tr>
<tr>
    <td><CopyableCode code="icon" /></td>
    <td><code>string (byte)</code></td>
    <td>Optional. Base64 encoded image representing the data exchange. Max Size: 3.0MiB Expected image dimensions are 512x512 pixels, however the API only performs validation on size of the encoded data. Note: For byte fields, the content of the fields are base64-encoded (which increases the size of the data by 33-36%) when using JSON on the wire.</td>
</tr>
<tr>
    <td><CopyableCode code="listingCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of listings contained in the data exchange.</td>
</tr>
<tr>
    <td><CopyableCode code="logLinkedDatasetQueryUserEmail" /></td>
    <td><code>boolean</code></td>
    <td>Optional. By default, false. If true, the DataExchange has an email sharing mandate enabled.</td>
</tr>
<tr>
    <td><CopyableCode code="primaryContact" /></td>
    <td><code>string</code></td>
    <td>Optional. Email or URL of the primary point of contact of the data exchange. Max Length: 1000 bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="sharingEnvironmentConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configurable data sharing environment option for a data exchange. (id: SharingEnvironmentConfig)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_data_exchanges_list">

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
    <td>Output only. The resource name of the data exchange. e.g. `projects/myproject/locations/us/dataExchanges/123`.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the data exchange. The description must not contain Unicode non-characters as well as C0 and C1 control codes except tabs (HT), new lines (LF), carriage returns (CR), and page breaks (FF). Default value is an empty string. Max length: 2000 bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="discoveryType" /></td>
    <td><code>string</code></td>
    <td>Optional. Type of discovery on the discovery page for all the listings under this exchange. Updating this field also updates (overwrites) the discovery_type field for all the listings under this exchange. (DISCOVERY_TYPE_UNSPECIFIED, DISCOVERY_TYPE_PRIVATE, DISCOVERY_TYPE_PUBLIC)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Human-readable display name of the data exchange. The display name must contain only Unicode letters, numbers (0-9), underscores (_), dashes (-), spaces ( ), ampersands (&) and must not start or end with spaces. Default value is an empty string. Max length: 63 bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="documentation" /></td>
    <td><code>string</code></td>
    <td>Optional. Documentation describing the data exchange.</td>
</tr>
<tr>
    <td><CopyableCode code="icon" /></td>
    <td><code>string (byte)</code></td>
    <td>Optional. Base64 encoded image representing the data exchange. Max Size: 3.0MiB Expected image dimensions are 512x512 pixels, however the API only performs validation on size of the encoded data. Note: For byte fields, the content of the fields are base64-encoded (which increases the size of the data by 33-36%) when using JSON on the wire.</td>
</tr>
<tr>
    <td><CopyableCode code="listingCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of listings contained in the data exchange.</td>
</tr>
<tr>
    <td><CopyableCode code="logLinkedDatasetQueryUserEmail" /></td>
    <td><code>boolean</code></td>
    <td>Optional. By default, false. If true, the DataExchange has an email sharing mandate enabled.</td>
</tr>
<tr>
    <td><CopyableCode code="primaryContact" /></td>
    <td><code>string</code></td>
    <td>Optional. Email or URL of the primary point of contact of the data exchange. Max Length: 1000 bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="sharingEnvironmentConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configurable data sharing environment option for a data exchange. (id: SharingEnvironmentConfig)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_data_exchanges_list">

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
    <td>Output only. The resource name of the data exchange. e.g. `projects/myproject/locations/us/dataExchanges/123`.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the data exchange. The description must not contain Unicode non-characters as well as C0 and C1 control codes except tabs (HT), new lines (LF), carriage returns (CR), and page breaks (FF). Default value is an empty string. Max length: 2000 bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="discoveryType" /></td>
    <td><code>string</code></td>
    <td>Optional. Type of discovery on the discovery page for all the listings under this exchange. Updating this field also updates (overwrites) the discovery_type field for all the listings under this exchange. (DISCOVERY_TYPE_UNSPECIFIED, DISCOVERY_TYPE_PRIVATE, DISCOVERY_TYPE_PUBLIC)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Human-readable display name of the data exchange. The display name must contain only Unicode letters, numbers (0-9), underscores (_), dashes (-), spaces ( ), ampersands (&) and must not start or end with spaces. Default value is an empty string. Max length: 63 bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="documentation" /></td>
    <td><code>string</code></td>
    <td>Optional. Documentation describing the data exchange.</td>
</tr>
<tr>
    <td><CopyableCode code="icon" /></td>
    <td><code>string (byte)</code></td>
    <td>Optional. Base64 encoded image representing the data exchange. Max Size: 3.0MiB Expected image dimensions are 512x512 pixels, however the API only performs validation on size of the encoded data. Note: For byte fields, the content of the fields are base64-encoded (which increases the size of the data by 33-36%) when using JSON on the wire.</td>
</tr>
<tr>
    <td><CopyableCode code="listingCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of listings contained in the data exchange.</td>
</tr>
<tr>
    <td><CopyableCode code="logLinkedDatasetQueryUserEmail" /></td>
    <td><code>boolean</code></td>
    <td>Optional. By default, false. If true, the DataExchange has an email sharing mandate enabled.</td>
</tr>
<tr>
    <td><CopyableCode code="primaryContact" /></td>
    <td><code>string</code></td>
    <td>Optional. Email or URL of the primary point of contact of the data exchange. Max Length: 1000 bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="sharingEnvironmentConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configurable data sharing environment option for a data exchange. (id: SharingEnvironmentConfig)</td>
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
    <td><a href="#projects_locations_data_exchanges_get"><CopyableCode code="projects_locations_data_exchanges_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_exchanges_id"><code>data_exchanges_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the details of a data exchange.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_data_exchanges_list"><CopyableCode code="organizations_locations_data_exchanges_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all data exchanges from projects in a given organization and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_exchanges_list"><CopyableCode code="projects_locations_data_exchanges_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all data exchanges in a given project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_exchanges_create"><CopyableCode code="projects_locations_data_exchanges_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-data_exchange_id"><code>data_exchange_id</code></a></td>
    <td>Creates a new data exchange.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_exchanges_patch"><CopyableCode code="projects_locations_data_exchanges_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_exchanges_id"><code>data_exchanges_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an existing data exchange.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_exchanges_delete"><CopyableCode code="projects_locations_data_exchanges_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_exchanges_id"><code>data_exchanges_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes an existing data exchange.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_exchanges_subscribe"><CopyableCode code="projects_locations_data_exchanges_subscribe" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-dataExchangesId"><code>dataExchangesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a Subscription to a Data Clean Room. This is a long-running operation as it will create one or more linked datasets. Throws a Bad Request error if the Data Exchange does not contain any listings.</td>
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
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-data_exchange_id">
    <td><CopyableCode code="data_exchange_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataExchangeId)</td>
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
    defaultValue="projects_locations_data_exchanges_get"
    values={[
        { label: 'projects_locations_data_exchanges_get', value: 'projects_locations_data_exchanges_get' },
        { label: 'organizations_locations_data_exchanges_list', value: 'organizations_locations_data_exchanges_list' },
        { label: 'projects_locations_data_exchanges_list', value: 'projects_locations_data_exchanges_list' }
    ]}
>
<TabItem value="projects_locations_data_exchanges_get">

Gets the details of a data exchange.

```sql
SELECT
name,
description,
discoveryType,
displayName,
documentation,
icon,
listingCount,
logLinkedDatasetQueryUserEmail,
primaryContact,
sharingEnvironmentConfig
FROM google.analyticshub.data_exchanges
WHERE locations_id = '{{ locations_id }}' -- required
AND data_exchanges_id = '{{ data_exchanges_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_data_exchanges_list">

Lists all data exchanges from projects in a given organization and location.

```sql
SELECT
name,
description,
discoveryType,
displayName,
documentation,
icon,
listingCount,
logLinkedDatasetQueryUserEmail,
primaryContact,
sharingEnvironmentConfig
FROM google.analyticshub.data_exchanges
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_data_exchanges_list">

Lists all data exchanges in a given project and location.

```sql
SELECT
name,
description,
discoveryType,
displayName,
documentation,
icon,
listingCount,
logLinkedDatasetQueryUserEmail,
primaryContact,
sharingEnvironmentConfig
FROM google.analyticshub.data_exchanges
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
    defaultValue="projects_locations_data_exchanges_create"
    values={[
        { label: 'projects_locations_data_exchanges_create', value: 'projects_locations_data_exchanges_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_data_exchanges_create">

Creates a new data exchange.

```sql
INSERT INTO google.analyticshub.data_exchanges (
data__description,
data__discoveryType,
data__displayName,
data__documentation,
data__icon,
data__logLinkedDatasetQueryUserEmail,
data__primaryContact,
data__sharingEnvironmentConfig,
locations_id,
projectsId,
data_exchange_id
)
SELECT 
'{{ description }}',
'{{ discoveryType }}',
'{{ displayName }}',
'{{ documentation }}',
'{{ icon }}',
{{ logLinkedDatasetQueryUserEmail }},
'{{ primaryContact }}',
'{{ sharingEnvironmentConfig }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ data_exchange_id }}'
RETURNING
name,
description,
discoveryType,
displayName,
documentation,
icon,
listingCount,
logLinkedDatasetQueryUserEmail,
primaryContact,
sharingEnvironmentConfig
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: data_exchanges
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the data_exchanges resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the data_exchanges resource.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Description of the data exchange. The description must not contain Unicode non-characters as well as C0 and C1 control codes except tabs (HT), new lines (LF), carriage returns (CR), and page breaks (FF). Default value is an empty string. Max length: 2000 bytes.
    - name: discoveryType
      value: "{{ discoveryType }}"
      description: |
        Optional. Type of discovery on the discovery page for all the listings under this exchange. Updating this field also updates (overwrites) the discovery_type field for all the listings under this exchange.
      valid_values: ['DISCOVERY_TYPE_UNSPECIFIED', 'DISCOVERY_TYPE_PRIVATE', 'DISCOVERY_TYPE_PUBLIC']
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. Human-readable display name of the data exchange. The display name must contain only Unicode letters, numbers (0-9), underscores (_), dashes (-), spaces ( ), ampersands (&) and must not start or end with spaces. Default value is an empty string. Max length: 63 bytes.
    - name: documentation
      value: "{{ documentation }}"
      description: |
        Optional. Documentation describing the data exchange.
    - name: icon
      value: "{{ icon }}"
      description: |
        Optional. Base64 encoded image representing the data exchange. Max Size: 3.0MiB Expected image dimensions are 512x512 pixels, however the API only performs validation on size of the encoded data. Note: For byte fields, the content of the fields are base64-encoded (which increases the size of the data by 33-36%) when using JSON on the wire.
    - name: logLinkedDatasetQueryUserEmail
      value: {{ logLinkedDatasetQueryUserEmail }}
      description: |
        Optional. By default, false. If true, the DataExchange has an email sharing mandate enabled.
    - name: primaryContact
      value: "{{ primaryContact }}"
      description: |
        Optional. Email or URL of the primary point of contact of the data exchange. Max Length: 1000 bytes.
    - name: sharingEnvironmentConfig
      description: |
        Optional. Configurable data sharing environment option for a data exchange.
      value:
        dcrExchangeConfig:
          secureDcrEnabled: {{ secureDcrEnabled }}
          singleLinkedDatasetPerCleanroom: {{ singleLinkedDatasetPerCleanroom }}
          singleSelectedResourceSharingRestriction: {{ singleSelectedResourceSharingRestriction }}
        defaultExchangeConfig: "{{ defaultExchangeConfig }}"
    - name: data_exchange_id
      value: "{{ data_exchange_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_data_exchanges_patch"
    values={[
        { label: 'projects_locations_data_exchanges_patch', value: 'projects_locations_data_exchanges_patch' }
    ]}
>
<TabItem value="projects_locations_data_exchanges_patch">

Updates an existing data exchange.

```sql
UPDATE google.analyticshub.data_exchanges
SET 
data__description = '{{ description }}',
data__discoveryType = '{{ discoveryType }}',
data__displayName = '{{ displayName }}',
data__documentation = '{{ documentation }}',
data__icon = '{{ icon }}',
data__logLinkedDatasetQueryUserEmail = {{ logLinkedDatasetQueryUserEmail }},
data__primaryContact = '{{ primaryContact }}',
data__sharingEnvironmentConfig = '{{ sharingEnvironmentConfig }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND data_exchanges_id = '{{ data_exchanges_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
description,
discoveryType,
displayName,
documentation,
icon,
listingCount,
logLinkedDatasetQueryUserEmail,
primaryContact,
sharingEnvironmentConfig;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_data_exchanges_delete"
    values={[
        { label: 'projects_locations_data_exchanges_delete', value: 'projects_locations_data_exchanges_delete' }
    ]}
>
<TabItem value="projects_locations_data_exchanges_delete">

Deletes an existing data exchange.

```sql
DELETE FROM google.analyticshub.data_exchanges
WHERE locations_id = '{{ locations_id }}' --required
AND data_exchanges_id = '{{ data_exchanges_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_data_exchanges_subscribe"
    values={[
        { label: 'projects_locations_data_exchanges_subscribe', value: 'projects_locations_data_exchanges_subscribe' }
    ]}
>
<TabItem value="projects_locations_data_exchanges_subscribe">

Creates a Subscription to a Data Clean Room. This is a long-running operation as it will create one or more linked datasets. Throws a Bad Request error if the Data Exchange does not contain any listings.

```sql
EXEC google.analyticshub.data_exchanges.projects_locations_data_exchanges_subscribe 
@locationsId='{{ locationsId }}' --required, 
@dataExchangesId='{{ dataExchangesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"destination": "{{ destination }}", 
"destinationDataset": "{{ destinationDataset }}", 
"subscriberContact": "{{ subscriberContact }}", 
"subscription": "{{ subscription }}"
}'
;
```
</TabItem>
</Tabs>
