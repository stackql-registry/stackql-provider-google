--- 
title: peered_dns_domains
hide_title: false
hide_table_of_contents: false
keywords:
  - peered_dns_domains
  - servicenetworking
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the peered_dns_domains resource in the google servicenetworking service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>peered_dns_domains</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="peered_dns_domains" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.servicenetworking.peered_dns_domains" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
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
    <td><CopyableCode code="peeredDnsDomains" /></td>
    <td><code>array</code></td>
    <td>The list of peered DNS domains.</td>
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
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-services_id"><code>services_id</code></a>, <a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-networks_id"><code>networks_id</code></a></td>
    <td></td>
    <td>Lists peered DNS domains for a connection.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-services_id"><code>services_id</code></a>, <a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-networks_id"><code>networks_id</code></a></td>
    <td></td>
    <td>Creates a peered DNS domain which sends requests for records in given namespace originating in the service producer VPC network to the consumer VPC network to be resolved.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-services_id"><code>services_id</code></a>, <a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-networks_id"><code>networks_id</code></a>, <a href="#parameter-peered_dns_domains_id"><code>peered_dns_domains_id</code></a></td>
    <td></td>
    <td>Deletes a peered DNS domain.</td>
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
<tr id="parameter-networks_id">
    <td><CopyableCode code="networks_id" /></td>
    <td><code>string</code></td>
    <td> (wire: networksId)</td>
</tr>
<tr id="parameter-peered_dns_domains_id">
    <td><CopyableCode code="peered_dns_domains_id" /></td>
    <td><code>string</code></td>
    <td> (wire: peeredDnsDomainsId)</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

Lists peered DNS domains for a connection.

```sql
SELECT
peeredDnsDomains
FROM google.servicenetworking.peered_dns_domains
WHERE services_id = '{{ services_id }}' -- required
AND projects_id = '{{ projects_id }}' -- required
AND networks_id = '{{ networks_id }}' -- required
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

Creates a peered DNS domain which sends requests for records in given namespace originating in the service producer VPC network to the consumer VPC network to be resolved.

```sql
INSERT INTO google.servicenetworking.peered_dns_domains (
data__dnsSuffix,
data__name,
services_id,
projects_id,
networks_id
)
SELECT 
'{{ dnsSuffix }}',
'{{ name }}',
'{{ services_id }}',
'{{ projects_id }}',
'{{ networks_id }}'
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
- name: peered_dns_domains
  props:
    - name: services_id
      value: "{{ services_id }}"
      description: Required parameter for the peered_dns_domains resource.
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the peered_dns_domains resource.
    - name: networks_id
      value: "{{ networks_id }}"
      description: Required parameter for the peered_dns_domains resource.
    - name: dnsSuffix
      value: "{{ dnsSuffix }}"
      description: |
        The DNS domain name suffix e.g. \`example.com.\`. Cloud DNS requires that a DNS suffix ends with a trailing dot.
    - name: name
      value: "{{ name }}"
      description: |
        Required. User assigned name for this resource. Must be unique within the consumer network. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.
`}</CodeBlock>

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

Deletes a peered DNS domain.

```sql
DELETE FROM google.servicenetworking.peered_dns_domains
WHERE services_id = '{{ services_id }}' --required
AND projects_id = '{{ projects_id }}' --required
AND networks_id = '{{ networks_id }}' --required
AND peered_dns_domains_id = '{{ peered_dns_domains_id }}' --required
;
```
</TabItem>
</Tabs>
