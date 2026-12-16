--- 
title: services
hide_title: false
hide_table_of_contents: false
keywords:
  - services
  - appengine
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the services resource in the google appengine service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>services</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="services" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.appengine.services" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>Output only. Relative name of the service within the application. Example: default.@OutputOnly</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. Full path to the Service resource in the API. Example: apps/myapp/services/default.@OutputOnly</td>
</tr>
<tr>
    <td><CopyableCode code="generatedCustomerMetadata" /></td>
    <td><code>object</code></td>
    <td>Additional Google Generated Customer Metadata, this field won't be provided by default and can be requested by setting the IncludeExtraData field in GetServiceRequest</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>A set of labels to apply to this service. Labels are key/value pairs that describe the service and all resources that belong to it (e.g., versions). The labels can be used to search and group resources, and are propagated to the usage and billing reports, enabling fine-grain analysis of costs. An example of using labels is to tag resources belonging to different environments (e.g., "env=prod", "env=qa"). Label keys and values can be no longer than 63 characters and can only contain lowercase letters, numeric characters, underscores, dashes, and international characters. Label keys must start with a lowercase letter or an international character. Each service can have at most 32 labels.</td>
</tr>
<tr>
    <td><CopyableCode code="networkSettings" /></td>
    <td><code>object</code></td>
    <td>Ingress settings for this service. Will apply to all versions. (id: NetworkSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="split" /></td>
    <td><code>object</code></td>
    <td>Mapping that defines fractional HTTP traffic diversion to different versions within the service. (id: TrafficSplit)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>Output only. Relative name of the service within the application. Example: default.@OutputOnly</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. Full path to the Service resource in the API. Example: apps/myapp/services/default.@OutputOnly</td>
</tr>
<tr>
    <td><CopyableCode code="generatedCustomerMetadata" /></td>
    <td><code>object</code></td>
    <td>Additional Google Generated Customer Metadata, this field won't be provided by default and can be requested by setting the IncludeExtraData field in GetServiceRequest</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>A set of labels to apply to this service. Labels are key/value pairs that describe the service and all resources that belong to it (e.g., versions). The labels can be used to search and group resources, and are propagated to the usage and billing reports, enabling fine-grain analysis of costs. An example of using labels is to tag resources belonging to different environments (e.g., "env=prod", "env=qa"). Label keys and values can be no longer than 63 characters and can only contain lowercase letters, numeric characters, underscores, dashes, and international characters. Label keys must start with a lowercase letter or an international character. Each service can have at most 32 labels.</td>
</tr>
<tr>
    <td><CopyableCode code="networkSettings" /></td>
    <td><code>object</code></td>
    <td>Ingress settings for this service. Will apply to all versions. (id: NetworkSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="split" /></td>
    <td><code>object</code></td>
    <td>Mapping that defines fractional HTTP traffic diversion to different versions within the service. (id: TrafficSplit)</td>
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
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-apps_id"><code>apps_id</code></a>, <a href="#parameter-services_id"><code>services_id</code></a></td>
    <td></td>
    <td>Gets the current configuration of the specified service.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-apps_id"><code>apps_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all the services in the application.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-applications_id"><code>applications_id</code></a>, <a href="#parameter-services_id"><code>services_id</code></a></td>
    <td><a href="#parameter-migrate_traffic"><code>migrate_traffic</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the configuration of the specified service.</td>
</tr>
<tr>
    <td><a href="#apps_services_patch"><CopyableCode code="apps_services_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-apps_id"><code>apps_id</code></a>, <a href="#parameter-services_id"><code>services_id</code></a></td>
    <td><a href="#parameter-migrate_traffic"><code>migrate_traffic</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the configuration of the specified service.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-applications_id"><code>applications_id</code></a>, <a href="#parameter-services_id"><code>services_id</code></a></td>
    <td></td>
    <td>Deletes the specified service and all enclosed versions.</td>
</tr>
<tr>
    <td><a href="#apps_services_delete"><CopyableCode code="apps_services_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-apps_id"><code>apps_id</code></a>, <a href="#parameter-services_id"><code>services_id</code></a></td>
    <td></td>
    <td>Deletes the specified service and all enclosed versions.</td>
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
<tr id="parameter-applications_id">
    <td><CopyableCode code="applications_id" /></td>
    <td><code>string</code></td>
    <td> (wire: applicationsId)</td>
</tr>
<tr id="parameter-apps_id">
    <td><CopyableCode code="apps_id" /></td>
    <td><code>string</code></td>
    <td> (wire: appsId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-services_id">
    <td><CopyableCode code="services_id" /></td>
    <td><code>string</code></td>
    <td> (wire: servicesId)</td>
</tr>
<tr id="parameter-migrate_traffic">
    <td><CopyableCode code="migrate_traffic" /></td>
    <td><code>boolean</code></td>
    <td> (wire: migrateTraffic)</td>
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
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets the current configuration of the specified service.

```sql
SELECT
id,
name,
generatedCustomerMetadata,
labels,
networkSettings,
split
FROM google.appengine.services
WHERE apps_id = '{{ apps_id }}' -- required
AND services_id = '{{ services_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists all the services in the application.

```sql
SELECT
id,
name,
generatedCustomerMetadata,
labels,
networkSettings,
split
FROM google.appengine.services
WHERE apps_id = '{{ apps_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' },
        { label: 'apps_services_patch', value: 'apps_services_patch' }
    ]}
>
<TabItem value="patch">

Updates the configuration of the specified service.

```sql
UPDATE google.appengine.services
SET 
data__generatedCustomerMetadata = '{{ generatedCustomerMetadata }}',
data__labels = '{{ labels }}',
data__networkSettings = '{{ networkSettings }}',
data__split = '{{ split }}'
WHERE 
projects_id = '{{ projects_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND applications_id = '{{ applications_id }}' --required
AND services_id = '{{ services_id }}' --required
AND migrate_traffic = {{ migrate_traffic}}
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
<TabItem value="apps_services_patch">

Updates the configuration of the specified service.

```sql
UPDATE google.appengine.services
SET 
data__generatedCustomerMetadata = '{{ generatedCustomerMetadata }}',
data__labels = '{{ labels }}',
data__networkSettings = '{{ networkSettings }}',
data__split = '{{ split }}'
WHERE 
apps_id = '{{ apps_id }}' --required
AND services_id = '{{ services_id }}' --required
AND migrate_traffic = {{ migrate_traffic}}
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' },
        { label: 'apps_services_delete', value: 'apps_services_delete' }
    ]}
>
<TabItem value="delete">

Deletes the specified service and all enclosed versions.

```sql
DELETE FROM google.appengine.services
WHERE projects_id = '{{ projects_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND applications_id = '{{ applications_id }}' --required
AND services_id = '{{ services_id }}' --required
;
```
</TabItem>
<TabItem value="apps_services_delete">

Deletes the specified service and all enclosed versions.

```sql
DELETE FROM google.appengine.services
WHERE apps_id = '{{ apps_id }}' --required
AND services_id = '{{ services_id }}' --required
;
```
</TabItem>
</Tabs>
