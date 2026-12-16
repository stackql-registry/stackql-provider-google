--- 
title: domain_mappings
hide_title: false
hide_table_of_contents: false
keywords:
  - domain_mappings
  - appengine
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the domain_mappings resource in the google appengine service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>domain_mappings</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="domain_mappings" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.appengine.domain_mappings" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' },
        { label: 'apps_domain_mappings_get', value: 'apps_domain_mappings_get' },
        { label: 'apps_domain_mappings_list', value: 'apps_domain_mappings_list' }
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
    <td>Relative name of the domain serving the application. Example: example.com.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. Full path to the DomainMapping resource in the API. Example: apps/myapp/domainMapping/example.com.@OutputOnly</td>
</tr>
<tr>
    <td><CopyableCode code="resourceRecords" /></td>
    <td><code>array</code></td>
    <td>Output only. The resource records required to configure this domain mapping. These records must be added to the domain's DNS configuration in order to serve the application via this domain mapping.@OutputOnly</td>
</tr>
<tr>
    <td><CopyableCode code="sslSettings" /></td>
    <td><code>object</code></td>
    <td>SSL configuration for this domain. If unconfigured, this domain will not serve with SSL. (id: SslSettings)</td>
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
    <td>Relative name of the domain serving the application. Example: example.com.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. Full path to the DomainMapping resource in the API. Example: apps/myapp/domainMapping/example.com.@OutputOnly</td>
</tr>
<tr>
    <td><CopyableCode code="resourceRecords" /></td>
    <td><code>array</code></td>
    <td>Output only. The resource records required to configure this domain mapping. These records must be added to the domain's DNS configuration in order to serve the application via this domain mapping.@OutputOnly</td>
</tr>
<tr>
    <td><CopyableCode code="sslSettings" /></td>
    <td><code>object</code></td>
    <td>SSL configuration for this domain. If unconfigured, this domain will not serve with SSL. (id: SslSettings)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="apps_domain_mappings_get">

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
    <td>Relative name of the domain serving the application. Example: example.com.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. Full path to the DomainMapping resource in the API. Example: apps/myapp/domainMapping/example.com.@OutputOnly</td>
</tr>
<tr>
    <td><CopyableCode code="resourceRecords" /></td>
    <td><code>array</code></td>
    <td>Output only. The resource records required to configure this domain mapping. These records must be added to the domain's DNS configuration in order to serve the application via this domain mapping.@OutputOnly</td>
</tr>
<tr>
    <td><CopyableCode code="sslSettings" /></td>
    <td><code>object</code></td>
    <td>SSL configuration for this domain. If unconfigured, this domain will not serve with SSL. (id: SslSettings)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="apps_domain_mappings_list">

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
    <td>Relative name of the domain serving the application. Example: example.com.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. Full path to the DomainMapping resource in the API. Example: apps/myapp/domainMapping/example.com.@OutputOnly</td>
</tr>
<tr>
    <td><CopyableCode code="resourceRecords" /></td>
    <td><code>array</code></td>
    <td>Output only. The resource records required to configure this domain mapping. These records must be added to the domain's DNS configuration in order to serve the application via this domain mapping.@OutputOnly</td>
</tr>
<tr>
    <td><CopyableCode code="sslSettings" /></td>
    <td><code>object</code></td>
    <td>SSL configuration for this domain. If unconfigured, this domain will not serve with SSL. (id: SslSettings)</td>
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
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-applications_id"><code>applications_id</code></a>, <a href="#parameter-domain_mappings_id"><code>domain_mappings_id</code></a></td>
    <td></td>
    <td>Gets the specified domain mapping.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-applications_id"><code>applications_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the domain mappings on an application.</td>
</tr>
<tr>
    <td><a href="#apps_domain_mappings_get"><CopyableCode code="apps_domain_mappings_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-apps_id"><code>apps_id</code></a>, <a href="#parameter-domain_mappings_id"><code>domain_mappings_id</code></a></td>
    <td></td>
    <td>Gets the specified domain mapping.</td>
</tr>
<tr>
    <td><a href="#apps_domain_mappings_list"><CopyableCode code="apps_domain_mappings_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-apps_id"><code>apps_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the domain mappings on an application.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-applications_id"><code>applications_id</code></a></td>
    <td><a href="#parameter-override_strategy"><code>override_strategy</code></a></td>
    <td>Maps a domain to an application. A user must be authorized to administer a domain in order to map it to an application. For a list of available authorized domains, see AuthorizedDomains.ListAuthorizedDomains.</td>
</tr>
<tr>
    <td><a href="#apps_domain_mappings_create"><CopyableCode code="apps_domain_mappings_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-apps_id"><code>apps_id</code></a></td>
    <td><a href="#parameter-override_strategy"><code>override_strategy</code></a></td>
    <td>Maps a domain to an application. A user must be authorized to administer a domain in order to map it to an application. For a list of available authorized domains, see AuthorizedDomains.ListAuthorizedDomains.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-applications_id"><code>applications_id</code></a>, <a href="#parameter-domain_mappings_id"><code>domain_mappings_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the specified domain mapping. To map an SSL certificate to a domain mapping, update certificate_id to point to an AuthorizedCertificate resource. A user must be authorized to administer the associated domain in order to update a DomainMapping resource.</td>
</tr>
<tr>
    <td><a href="#apps_domain_mappings_patch"><CopyableCode code="apps_domain_mappings_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-apps_id"><code>apps_id</code></a>, <a href="#parameter-domain_mappings_id"><code>domain_mappings_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the specified domain mapping. To map an SSL certificate to a domain mapping, update certificate_id to point to an AuthorizedCertificate resource. A user must be authorized to administer the associated domain in order to update a DomainMapping resource.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-applications_id"><code>applications_id</code></a>, <a href="#parameter-domain_mappings_id"><code>domain_mappings_id</code></a></td>
    <td></td>
    <td>Deletes the specified domain mapping. A user must be authorized to administer the associated domain in order to delete a DomainMapping resource.</td>
</tr>
<tr>
    <td><a href="#apps_domain_mappings_delete"><CopyableCode code="apps_domain_mappings_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-apps_id"><code>apps_id</code></a>, <a href="#parameter-domain_mappings_id"><code>domain_mappings_id</code></a></td>
    <td></td>
    <td>Deletes the specified domain mapping. A user must be authorized to administer the associated domain in order to delete a DomainMapping resource.</td>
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
<tr id="parameter-domain_mappings_id">
    <td><CopyableCode code="domain_mappings_id" /></td>
    <td><code>string</code></td>
    <td> (wire: domainMappingsId)</td>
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
<tr id="parameter-override_strategy">
    <td><CopyableCode code="override_strategy" /></td>
    <td><code>string</code></td>
    <td> (wire: overrideStrategy)</td>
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
        { label: 'list', value: 'list' },
        { label: 'apps_domain_mappings_get', value: 'apps_domain_mappings_get' },
        { label: 'apps_domain_mappings_list', value: 'apps_domain_mappings_list' }
    ]}
>
<TabItem value="get">

Gets the specified domain mapping.

```sql
SELECT
id,
name,
resourceRecords,
sslSettings
FROM google.appengine.domain_mappings
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND applications_id = '{{ applications_id }}' -- required
AND domain_mappings_id = '{{ domain_mappings_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists the domain mappings on an application.

```sql
SELECT
id,
name,
resourceRecords,
sslSettings
FROM google.appengine.domain_mappings
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND applications_id = '{{ applications_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="apps_domain_mappings_get">

Gets the specified domain mapping.

```sql
SELECT
id,
name,
resourceRecords,
sslSettings
FROM google.appengine.domain_mappings
WHERE apps_id = '{{ apps_id }}' -- required
AND domain_mappings_id = '{{ domain_mappings_id }}' -- required
;
```
</TabItem>
<TabItem value="apps_domain_mappings_list">

Lists the domain mappings on an application.

```sql
SELECT
id,
name,
resourceRecords,
sslSettings
FROM google.appengine.domain_mappings
WHERE apps_id = '{{ apps_id }}' -- required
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
        { label: 'apps_domain_mappings_create', value: 'apps_domain_mappings_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Maps a domain to an application. A user must be authorized to administer a domain in order to map it to an application. For a list of available authorized domains, see AuthorizedDomains.ListAuthorizedDomains.

```sql
INSERT INTO google.appengine.domain_mappings (
data__id,
data__sslSettings,
projects_id,
locations_id,
applications_id,
override_strategy
)
SELECT 
'{{ id }}',
'{{ sslSettings }}',
'{{ projects_id }}',
'{{ locations_id }}',
'{{ applications_id }}',
'{{ override_strategy }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="apps_domain_mappings_create">

Maps a domain to an application. A user must be authorized to administer a domain in order to map it to an application. For a list of available authorized domains, see AuthorizedDomains.ListAuthorizedDomains.

```sql
INSERT INTO google.appengine.domain_mappings (
data__id,
data__sslSettings,
apps_id,
override_strategy
)
SELECT 
'{{ id }}',
'{{ sslSettings }}',
'{{ apps_id }}',
'{{ override_strategy }}'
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
- name: domain_mappings
  props:
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the domain_mappings resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the domain_mappings resource.
    - name: applications_id
      value: "{{ applications_id }}"
      description: Required parameter for the domain_mappings resource.
    - name: apps_id
      value: "{{ apps_id }}"
      description: Required parameter for the domain_mappings resource.
    - name: id
      value: "{{ id }}"
      description: |
        Relative name of the domain serving the application. Example: example.com.
    - name: sslSettings
      description: |
        SSL configuration for this domain. If unconfigured, this domain will not serve with SSL.
      value:
        certificateId: "{{ certificateId }}"
        pendingManagedCertificateId: "{{ pendingManagedCertificateId }}"
        sslManagementType: "{{ sslManagementType }}"
    - name: override_strategy
      value: "{{ override_strategy }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' },
        { label: 'apps_domain_mappings_patch', value: 'apps_domain_mappings_patch' }
    ]}
>
<TabItem value="patch">

Updates the specified domain mapping. To map an SSL certificate to a domain mapping, update certificate_id to point to an AuthorizedCertificate resource. A user must be authorized to administer the associated domain in order to update a DomainMapping resource.

```sql
UPDATE google.appengine.domain_mappings
SET 
data__id = '{{ id }}',
data__sslSettings = '{{ sslSettings }}'
WHERE 
projects_id = '{{ projects_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND applications_id = '{{ applications_id }}' --required
AND domain_mappings_id = '{{ domain_mappings_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
<TabItem value="apps_domain_mappings_patch">

Updates the specified domain mapping. To map an SSL certificate to a domain mapping, update certificate_id to point to an AuthorizedCertificate resource. A user must be authorized to administer the associated domain in order to update a DomainMapping resource.

```sql
UPDATE google.appengine.domain_mappings
SET 
data__id = '{{ id }}',
data__sslSettings = '{{ sslSettings }}'
WHERE 
apps_id = '{{ apps_id }}' --required
AND domain_mappings_id = '{{ domain_mappings_id }}' --required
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
        { label: 'apps_domain_mappings_delete', value: 'apps_domain_mappings_delete' }
    ]}
>
<TabItem value="delete">

Deletes the specified domain mapping. A user must be authorized to administer the associated domain in order to delete a DomainMapping resource.

```sql
DELETE FROM google.appengine.domain_mappings
WHERE projects_id = '{{ projects_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND applications_id = '{{ applications_id }}' --required
AND domain_mappings_id = '{{ domain_mappings_id }}' --required
;
```
</TabItem>
<TabItem value="apps_domain_mappings_delete">

Deletes the specified domain mapping. A user must be authorized to administer the associated domain in order to delete a DomainMapping resource.

```sql
DELETE FROM google.appengine.domain_mappings
WHERE apps_id = '{{ apps_id }}' --required
AND domain_mappings_id = '{{ domain_mappings_id }}' --required
;
```
</TabItem>
</Tabs>
