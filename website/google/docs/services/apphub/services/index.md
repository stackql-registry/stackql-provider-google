--- 
title: services
hide_title: false
hide_table_of_contents: false
keywords:
  - services
  - apphub
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the services resource in the google apphub service using SQL"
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
<tr><td><b>Id</b></td><td><CopyableCode code="google.apphub.services" /></td></tr>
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
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Identifier. The resource name of a Service. Format: `"projects/&#123;host-project-id&#125;/locations/&#123;location&#125;/applications/&#123;application-id&#125;/services/&#123;service-id&#125;"`</td>
</tr>
<tr>
    <td><CopyableCode code="attributes" /></td>
    <td><code>object</code></td>
    <td>Optional. Consumer provided attributes. (id: Attributes)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. User-defined description of a Service. Can have a maximum length of 2048 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="discoveredService" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The resource name of the original discovered service.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User-defined name for the Service. Can have a maximum length of 63 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. Properties of an underlying compute resource that can comprise a Service. These are immutable. (id: ServiceProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="serviceReference" /></td>
    <td><code>object</code></td>
    <td>Output only. Reference to an underlying networking resource that can comprise a Service. These are immutable. (id: ServiceReference)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Service state. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, DETACHED)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. A universally unique identifier (UUID) for the `Service` in the UUID4 format.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time.</td>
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
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Identifier. The resource name of a Service. Format: `"projects/&#123;host-project-id&#125;/locations/&#123;location&#125;/applications/&#123;application-id&#125;/services/&#123;service-id&#125;"`</td>
</tr>
<tr>
    <td><CopyableCode code="attributes" /></td>
    <td><code>object</code></td>
    <td>Optional. Consumer provided attributes. (id: Attributes)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. User-defined description of a Service. Can have a maximum length of 2048 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="discoveredService" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The resource name of the original discovered service.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User-defined name for the Service. Can have a maximum length of 63 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. Properties of an underlying compute resource that can comprise a Service. These are immutable. (id: ServiceProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="serviceReference" /></td>
    <td><code>object</code></td>
    <td>Output only. Reference to an underlying networking resource that can comprise a Service. These are immutable. (id: ServiceReference)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Service state. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, DETACHED)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. A universally unique identifier (UUID) for the `Service` in the UUID4 format.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-applications_id"><code>applications_id</code></a>, <a href="#parameter-services_id"><code>services_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a Service in an Application.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-applications_id"><code>applications_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Services in an Application.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-applications_id"><code>applications_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-service_id"><code>service_id</code></a></td>
    <td>Creates a Service in an Application.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-applications_id"><code>applications_id</code></a>, <a href="#parameter-services_id"><code>services_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a Service in an Application.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-applications_id"><code>applications_id</code></a>, <a href="#parameter-services_id"><code>services_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a Service from an Application.</td>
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
<tr id="parameter-services_id">
    <td><CopyableCode code="services_id" /></td>
    <td><code>string</code></td>
    <td> (wire: servicesId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-service_id">
    <td><CopyableCode code="service_id" /></td>
    <td><code>string</code></td>
    <td> (wire: serviceId)</td>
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

Gets a Service in an Application.

```sql
SELECT
name,
attributes,
createTime,
description,
discoveredService,
displayName,
serviceProperties,
serviceReference,
state,
uid,
updateTime
FROM google.apphub.services
WHERE locations_id = '{{ locations_id }}' -- required
AND applications_id = '{{ applications_id }}' -- required
AND services_id = '{{ services_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists Services in an Application.

```sql
SELECT
name,
attributes,
createTime,
description,
discoveredService,
displayName,
serviceProperties,
serviceReference,
state,
uid,
updateTime
FROM google.apphub.services
WHERE locations_id = '{{ locations_id }}' -- required
AND applications_id = '{{ applications_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a Service in an Application.

```sql
INSERT INTO google.apphub.services (
data__attributes,
data__description,
data__discoveredService,
data__displayName,
data__name,
locations_id,
applications_id,
projectsId,
request_id,
service_id
)
SELECT 
'{{ attributes }}',
'{{ description }}',
'{{ discoveredService }}',
'{{ displayName }}',
'{{ name }}',
'{{ locations_id }}',
'{{ applications_id }}',
'{{ projectsId }}',
'{{ request_id }}',
'{{ service_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: services
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the services resource.
    - name: applications_id
      value: "{{ applications_id }}"
      description: Required parameter for the services resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the services resource.
    - name: attributes
      description: |
        Optional. Consumer provided attributes.
      value:
        businessOwners:
          - displayName: "{{ displayName }}"
            email: "{{ email }}"
        criticality:
          type: "{{ type }}"
        developerOwners:
          - displayName: "{{ displayName }}"
            email: "{{ email }}"
        environment:
          type: "{{ type }}"
        operatorOwners:
          - displayName: "{{ displayName }}"
            email: "{{ email }}"
    - name: description
      value: "{{ description }}"
      description: |
        Optional. User-defined description of a Service. Can have a maximum length of 2048 characters.
    - name: discoveredService
      value: "{{ discoveredService }}"
      description: |
        Required. Immutable. The resource name of the original discovered service.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. User-defined name for the Service. Can have a maximum length of 63 characters.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of a Service. Format: \`"projects/{host-project-id}/locations/{location}/applications/{application-id}/services/{service-id}"\`
    - name: request_id
      value: "{{ request_id }}"
    - name: service_id
      value: "{{ service_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates a Service in an Application.

```sql
UPDATE google.apphub.services
SET 
data__attributes = '{{ attributes }}',
data__description = '{{ description }}',
data__discoveredService = '{{ discoveredService }}',
data__displayName = '{{ displayName }}',
data__name = '{{ name }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND applications_id = '{{ applications_id }}' --required
AND services_id = '{{ services_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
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
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a Service from an Application.

```sql
DELETE FROM google.apphub.services
WHERE locations_id = '{{ locations_id }}' --required
AND applications_id = '{{ applications_id }}' --required
AND services_id = '{{ services_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
