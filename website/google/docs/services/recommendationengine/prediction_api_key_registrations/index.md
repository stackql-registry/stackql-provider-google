--- 
title: prediction_api_key_registrations
hide_title: false
hide_table_of_contents: false
keywords:
  - prediction_api_key_registrations
  - recommendationengine
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the prediction_api_key_registrations resource in the google recommendationengine service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>prediction_api_key_registrations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="prediction_api_key_registrations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.recommendationengine.prediction_api_key_registrations" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_catalogs_event_stores_prediction_api_key_registrations_list"
    values={[
        { label: 'projects_locations_catalogs_event_stores_prediction_api_key_registrations_list', value: 'projects_locations_catalogs_event_stores_prediction_api_key_registrations_list' }
    ]}
>
<TabItem value="projects_locations_catalogs_event_stores_prediction_api_key_registrations_list">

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
    <td><CopyableCode code="apiKey" /></td>
    <td><code>string</code></td>
    <td>The API key.</td>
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
    <td><a href="#projects_locations_catalogs_event_stores_prediction_api_key_registrations_list"><CopyableCode code="projects_locations_catalogs_event_stores_prediction_api_key_registrations_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-catalogs_id"><code>catalogs_id</code></a>, <a href="#parameter-event_stores_id"><code>event_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List the registered apiKeys for use with predict method.</td>
</tr>
<tr>
    <td><a href="#projects_locations_catalogs_event_stores_prediction_api_key_registrations_create"><CopyableCode code="projects_locations_catalogs_event_stores_prediction_api_key_registrations_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-catalogs_id"><code>catalogs_id</code></a>, <a href="#parameter-event_stores_id"><code>event_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Register an API key for use with predict method.</td>
</tr>
<tr>
    <td><a href="#projects_locations_catalogs_event_stores_prediction_api_key_registrations_delete"><CopyableCode code="projects_locations_catalogs_event_stores_prediction_api_key_registrations_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-catalogs_id"><code>catalogs_id</code></a>, <a href="#parameter-event_stores_id"><code>event_stores_id</code></a>, <a href="#parameter-prediction_api_key_registrations_id"><code>prediction_api_key_registrations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Unregister an apiKey from using for predict method.</td>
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
<tr id="parameter-catalogs_id">
    <td><CopyableCode code="catalogs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: catalogsId)</td>
</tr>
<tr id="parameter-event_stores_id">
    <td><CopyableCode code="event_stores_id" /></td>
    <td><code>string</code></td>
    <td> (wire: eventStoresId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-prediction_api_key_registrations_id">
    <td><CopyableCode code="prediction_api_key_registrations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: predictionApiKeyRegistrationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_catalogs_event_stores_prediction_api_key_registrations_list"
    values={[
        { label: 'projects_locations_catalogs_event_stores_prediction_api_key_registrations_list', value: 'projects_locations_catalogs_event_stores_prediction_api_key_registrations_list' }
    ]}
>
<TabItem value="projects_locations_catalogs_event_stores_prediction_api_key_registrations_list">

List the registered apiKeys for use with predict method.

```sql
SELECT
apiKey
FROM google.recommendationengine.prediction_api_key_registrations
WHERE locations_id = '{{ locations_id }}' -- required
AND catalogs_id = '{{ catalogs_id }}' -- required
AND event_stores_id = '{{ event_stores_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_catalogs_event_stores_prediction_api_key_registrations_create"
    values={[
        { label: 'projects_locations_catalogs_event_stores_prediction_api_key_registrations_create', value: 'projects_locations_catalogs_event_stores_prediction_api_key_registrations_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_catalogs_event_stores_prediction_api_key_registrations_create">

Register an API key for use with predict method.

```sql
INSERT INTO google.recommendationengine.prediction_api_key_registrations (
data__predictionApiKeyRegistration,
locations_id,
catalogs_id,
event_stores_id,
projectsId
)
SELECT 
'{{ predictionApiKeyRegistration }}',
'{{ locations_id }}',
'{{ catalogs_id }}',
'{{ event_stores_id }}',
'{{ projectsId }}'
RETURNING
apiKey
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: prediction_api_key_registrations
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the prediction_api_key_registrations resource.
    - name: catalogs_id
      value: "{{ catalogs_id }}"
      description: Required parameter for the prediction_api_key_registrations resource.
    - name: event_stores_id
      value: "{{ event_stores_id }}"
      description: Required parameter for the prediction_api_key_registrations resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the prediction_api_key_registrations resource.
    - name: predictionApiKeyRegistration
      description: |
        Required. The prediction API key registration.
      value:
        apiKey: "{{ apiKey }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_catalogs_event_stores_prediction_api_key_registrations_delete"
    values={[
        { label: 'projects_locations_catalogs_event_stores_prediction_api_key_registrations_delete', value: 'projects_locations_catalogs_event_stores_prediction_api_key_registrations_delete' }
    ]}
>
<TabItem value="projects_locations_catalogs_event_stores_prediction_api_key_registrations_delete">

Unregister an apiKey from using for predict method.

```sql
DELETE FROM google.recommendationengine.prediction_api_key_registrations
WHERE locations_id = '{{ locations_id }}' --required
AND catalogs_id = '{{ catalogs_id }}' --required
AND event_stores_id = '{{ event_stores_id }}' --required
AND prediction_api_key_registrations_id = '{{ prediction_api_key_registrations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
