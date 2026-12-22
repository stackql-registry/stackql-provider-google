--- 
title: cloud_vm_clusters
hide_title: false
hide_table_of_contents: false
keywords:
  - cloud_vm_clusters
  - oracledatabase
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the cloud_vm_clusters resource in the google oracledatabase service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>cloud_vm_clusters</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="cloud_vm_clusters" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.oracledatabase.cloud_vm_clusters" /></td></tr>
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
    <td>Identifier. The name of the VM Cluster resource with the format: projects/&#123;project&#125;/locations/&#123;region&#125;/cloudVmClusters/&#123;cloud_vm_cluster&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="backupOdbSubnet" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The name of the backup OdbSubnet associated with the VM Cluster. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/odbNetworks/&#123;odb_network&#125;/odbSubnets/&#123;odb_subnet&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="backupSubnetCidr" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. CIDR range of the backup subnet.</td>
</tr>
<tr>
    <td><CopyableCode code="cidr" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. Network settings. CIDR to use for cluster IP allocation.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The date and time that the VM cluster was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. User friendly name for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="exadataInfrastructure" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The name of the Exadata Infrastructure resource on which VM cluster resource is created, in the following format: projects/&#123;project&#125;/locations/&#123;region&#125;/cloudExadataInfrastuctures/&#123;cloud_extradata_infrastructure&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="exascaleDbStorageVault" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The name of ExascaleDbStorageVault associated with the VM Cluster. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/exascaleDbStorageVaults/&#123;exascale_db_storage_vault&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="gcpOracleZone" /></td>
    <td><code>string</code></td>
    <td>Output only. The GCP Oracle zone where Oracle CloudVmCluster is hosted. This will be the same as the gcp_oracle_zone of the CloudExadataInfrastructure. Example: us-east4-b-r2.</td>
</tr>
<tr>
    <td><CopyableCode code="identityConnector" /></td>
    <td><code>object</code></td>
    <td>Output only. The identity connector details which will allow OCI to securely access the resources in the customer project. (id: IdentityConnector)</td>
</tr>
<tr>
    <td><CopyableCode code="identityConnectorDisabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Input only. Immutable. If set to true, disables the automatic provisioning of the Workload Identity Connector during creation. If set to false or omitted, the Workload Identity Connector will be automatically provisioned by default. Note: Provisioning the Workload Identity Connector is a prerequisite for enabling Google Cloud CMEK.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels or tags associated with the VM Cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The name of the VPC network. Format: projects/&#123;project&#125;/global/networks/&#123;network&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="odbDnsZone" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The name of the OdbDnsZone for using custom domain name for the VM Cluster. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/odbNetworks/&#123;odb_network&#125;/odbDnsZones/&#123;odb_dns_zone&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="odbNetwork" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The name of the OdbNetwork associated with the VM Cluster. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/odbNetworks/&#123;odb_network&#125; It is optional but if specified, this should match the parent ODBNetwork of the odb_subnet and backup_odb_subnet.</td>
</tr>
<tr>
    <td><CopyableCode code="odbSubnet" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The name of the OdbSubnet associated with the VM Cluster for IP allocation. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/odbNetworks/&#123;odb_network&#125;/odbSubnets/&#123;odb_subnet&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="properties" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. Various properties of the VM Cluster. (id: CloudVmClusterProperties)</td>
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
    <td>Identifier. The name of the VM Cluster resource with the format: projects/&#123;project&#125;/locations/&#123;region&#125;/cloudVmClusters/&#123;cloud_vm_cluster&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="backupOdbSubnet" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The name of the backup OdbSubnet associated with the VM Cluster. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/odbNetworks/&#123;odb_network&#125;/odbSubnets/&#123;odb_subnet&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="backupSubnetCidr" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. CIDR range of the backup subnet.</td>
</tr>
<tr>
    <td><CopyableCode code="cidr" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. Network settings. CIDR to use for cluster IP allocation.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The date and time that the VM cluster was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. User friendly name for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="exadataInfrastructure" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The name of the Exadata Infrastructure resource on which VM cluster resource is created, in the following format: projects/&#123;project&#125;/locations/&#123;region&#125;/cloudExadataInfrastuctures/&#123;cloud_extradata_infrastructure&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="exascaleDbStorageVault" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The name of ExascaleDbStorageVault associated with the VM Cluster. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/exascaleDbStorageVaults/&#123;exascale_db_storage_vault&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="gcpOracleZone" /></td>
    <td><code>string</code></td>
    <td>Output only. The GCP Oracle zone where Oracle CloudVmCluster is hosted. This will be the same as the gcp_oracle_zone of the CloudExadataInfrastructure. Example: us-east4-b-r2.</td>
</tr>
<tr>
    <td><CopyableCode code="identityConnector" /></td>
    <td><code>object</code></td>
    <td>Output only. The identity connector details which will allow OCI to securely access the resources in the customer project. (id: IdentityConnector)</td>
</tr>
<tr>
    <td><CopyableCode code="identityConnectorDisabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Input only. Immutable. If set to true, disables the automatic provisioning of the Workload Identity Connector during creation. If set to false or omitted, the Workload Identity Connector will be automatically provisioned by default. Note: Provisioning the Workload Identity Connector is a prerequisite for enabling Google Cloud CMEK.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels or tags associated with the VM Cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The name of the VPC network. Format: projects/&#123;project&#125;/global/networks/&#123;network&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="odbDnsZone" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The name of the OdbDnsZone for using custom domain name for the VM Cluster. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/odbNetworks/&#123;odb_network&#125;/odbDnsZones/&#123;odb_dns_zone&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="odbNetwork" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The name of the OdbNetwork associated with the VM Cluster. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/odbNetworks/&#123;odb_network&#125; It is optional but if specified, this should match the parent ODBNetwork of the odb_subnet and backup_odb_subnet.</td>
</tr>
<tr>
    <td><CopyableCode code="odbSubnet" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The name of the OdbSubnet associated with the VM Cluster for IP allocation. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/odbNetworks/&#123;odb_network&#125;/odbSubnets/&#123;odb_subnet&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="properties" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. Various properties of the VM Cluster. (id: CloudVmClusterProperties)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-cloud_vm_clusters_id"><code>cloud_vm_clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single VM Cluster.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the VM Clusters in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-cloud_vm_cluster_id"><code>cloud_vm_cluster_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new VM Cluster in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-cloud_vm_clusters_id"><code>cloud_vm_clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single Vm Cluster.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-cloud_vm_clusters_id"><code>cloud_vm_clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single VM Cluster.</td>
</tr>
<tr>
    <td><a href="#disable_identity_connector"><CopyableCode code="disable_identity_connector" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-cloudVmClustersId"><code>cloudVmClustersId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Disables the Workload Identity Connector for a Cloud VM Cluster.</td>
</tr>
<tr>
    <td><a href="#enable_identity_connector"><CopyableCode code="enable_identity_connector" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-cloudVmClustersId"><code>cloudVmClustersId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Enables the Workload Identity Connector for a Cloud VM Cluster.</td>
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
<tr id="parameter-cloudVmClustersId">
    <td><CopyableCode code="cloudVmClustersId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-cloud_vm_clusters_id">
    <td><CopyableCode code="cloud_vm_clusters_id" /></td>
    <td><code>string</code></td>
    <td> (wire: cloudVmClustersId)</td>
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
<tr id="parameter-cloud_vm_cluster_id">
    <td><CopyableCode code="cloud_vm_cluster_id" /></td>
    <td><code>string</code></td>
    <td> (wire: cloudVmClusterId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-force">
    <td><CopyableCode code="force" /></td>
    <td><code>boolean</code></td>
    <td></td>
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

Gets details of a single VM Cluster.

```sql
SELECT
name,
backupOdbSubnet,
backupSubnetCidr,
cidr,
createTime,
displayName,
exadataInfrastructure,
exascaleDbStorageVault,
gcpOracleZone,
identityConnector,
identityConnectorDisabled,
labels,
network,
odbDnsZone,
odbNetwork,
odbSubnet,
properties
FROM google.oracledatabase.cloud_vm_clusters
WHERE locations_id = '{{ locations_id }}' -- required
AND cloud_vm_clusters_id = '{{ cloud_vm_clusters_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists the VM Clusters in a given project and location.

```sql
SELECT
name,
backupOdbSubnet,
backupSubnetCidr,
cidr,
createTime,
displayName,
exadataInfrastructure,
exascaleDbStorageVault,
gcpOracleZone,
identityConnector,
identityConnectorDisabled,
labels,
network,
odbDnsZone,
odbNetwork,
odbSubnet,
properties
FROM google.oracledatabase.cloud_vm_clusters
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
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a new VM Cluster in a given project and location.

```sql
INSERT INTO google.oracledatabase.cloud_vm_clusters (
data__backupOdbSubnet,
data__backupSubnetCidr,
data__cidr,
data__displayName,
data__exadataInfrastructure,
data__exascaleDbStorageVault,
data__identityConnectorDisabled,
data__labels,
data__name,
data__network,
data__odbDnsZone,
data__odbNetwork,
data__odbSubnet,
data__properties,
locations_id,
projectsId,
cloud_vm_cluster_id,
request_id
)
SELECT 
'{{ backupOdbSubnet }}',
'{{ backupSubnetCidr }}',
'{{ cidr }}',
'{{ displayName }}',
'{{ exadataInfrastructure }}',
'{{ exascaleDbStorageVault }}',
{{ identityConnectorDisabled }},
'{{ labels }}',
'{{ name }}',
'{{ network }}',
'{{ odbDnsZone }}',
'{{ odbNetwork }}',
'{{ odbSubnet }}',
'{{ properties }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ cloud_vm_cluster_id }}',
'{{ request_id }}'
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
- name: cloud_vm_clusters
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the cloud_vm_clusters resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the cloud_vm_clusters resource.
    - name: backupOdbSubnet
      value: "{{ backupOdbSubnet }}"
      description: |
        Optional. Immutable. The name of the backup OdbSubnet associated with the VM Cluster. Format: projects/{project}/locations/{location}/odbNetworks/{odb_network}/odbSubnets/{odb_subnet}
    - name: backupSubnetCidr
      value: "{{ backupSubnetCidr }}"
      description: |
        Optional. Immutable. CIDR range of the backup subnet.
    - name: cidr
      value: "{{ cidr }}"
      description: |
        Optional. Immutable. Network settings. CIDR to use for cluster IP allocation.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. Immutable. User friendly name for this resource.
    - name: exadataInfrastructure
      value: "{{ exadataInfrastructure }}"
      description: |
        Required. Immutable. The name of the Exadata Infrastructure resource on which VM cluster resource is created, in the following format: projects/{project}/locations/{region}/cloudExadataInfrastuctures/{cloud_extradata_infrastructure}
    - name: exascaleDbStorageVault
      value: "{{ exascaleDbStorageVault }}"
      description: |
        Optional. Immutable. The name of ExascaleDbStorageVault associated with the VM Cluster. Format: projects/{project}/locations/{location}/exascaleDbStorageVaults/{exascale_db_storage_vault}
    - name: identityConnectorDisabled
      value: {{ identityConnectorDisabled }}
      description: |
        Optional. Input only. Immutable. If set to true, disables the automatic provisioning of the Workload Identity Connector during creation. If set to false or omitted, the Workload Identity Connector will be automatically provisioned by default. Note: Provisioning the Workload Identity Connector is a prerequisite for enabling Google Cloud CMEK.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels or tags associated with the VM Cluster.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The name of the VM Cluster resource with the format: projects/{project}/locations/{region}/cloudVmClusters/{cloud_vm_cluster}
    - name: network
      value: "{{ network }}"
      description: |
        Optional. Immutable. The name of the VPC network. Format: projects/{project}/global/networks/{network}
    - name: odbDnsZone
      value: "{{ odbDnsZone }}"
      description: |
        Optional. Immutable. The name of the OdbDnsZone for using custom domain name for the VM Cluster. Format: projects/{project}/locations/{location}/odbNetworks/{odb_network}/odbDnsZones/{odb_dns_zone}
    - name: odbNetwork
      value: "{{ odbNetwork }}"
      description: |
        Optional. Immutable. The name of the OdbNetwork associated with the VM Cluster. Format: projects/{project}/locations/{location}/odbNetworks/{odb_network} It is optional but if specified, this should match the parent ODBNetwork of the odb_subnet and backup_odb_subnet.
    - name: odbSubnet
      value: "{{ odbSubnet }}"
      description: |
        Optional. Immutable. The name of the OdbSubnet associated with the VM Cluster for IP allocation. Format: projects/{project}/locations/{location}/odbNetworks/{odb_network}/odbSubnets/{odb_subnet}
    - name: properties
      description: |
        Optional. Immutable. Various properties of the VM Cluster.
      value:
        clusterName: "{{ clusterName }}"
        compartmentId: "{{ compartmentId }}"
        computeModel: "{{ computeModel }}"
        cpuCoreCount: {{ cpuCoreCount }}
        dataStorageSizeTb: {{ dataStorageSizeTb }}
        dbNodeStorageSizeGb: {{ dbNodeStorageSizeGb }}
        dbServerOcids:
          - "{{ dbServerOcids }}"
        diagnosticsDataCollectionOptions:
          diagnosticsEventsEnabled: {{ diagnosticsEventsEnabled }}
          healthMonitoringEnabled: {{ healthMonitoringEnabled }}
          incidentLogsEnabled: {{ incidentLogsEnabled }}
        diskRedundancy: "{{ diskRedundancy }}"
        dnsListenerIp: "{{ dnsListenerIp }}"
        domain: "{{ domain }}"
        giVersion: "{{ giVersion }}"
        hostname: "{{ hostname }}"
        hostnamePrefix: "{{ hostnamePrefix }}"
        licenseType: "{{ licenseType }}"
        localBackupEnabled: {{ localBackupEnabled }}
        memorySizeGb: {{ memorySizeGb }}
        nodeCount: {{ nodeCount }}
        ociUrl: "{{ ociUrl }}"
        ocid: "{{ ocid }}"
        ocpuCount: {{ ocpuCount }}
        scanDns: "{{ scanDns }}"
        scanDnsRecordId: "{{ scanDnsRecordId }}"
        scanIpIds:
          - "{{ scanIpIds }}"
        scanListenerPortTcp: {{ scanListenerPortTcp }}
        scanListenerPortTcpSsl: {{ scanListenerPortTcpSsl }}
        shape: "{{ shape }}"
        sparseDiskgroupEnabled: {{ sparseDiskgroupEnabled }}
        sshPublicKeys:
          - "{{ sshPublicKeys }}"
        state: "{{ state }}"
        storageManagementType: "{{ storageManagementType }}"
        storageSizeGb: {{ storageSizeGb }}
        systemVersion: "{{ systemVersion }}"
        timeZone:
          id: "{{ id }}"
          version: "{{ version }}"
        vmBackupStorageType: "{{ vmBackupStorageType }}"
        vmFileSystemStorageType: "{{ vmFileSystemStorageType }}"
    - name: cloud_vm_cluster_id
      value: "{{ cloud_vm_cluster_id }}"
    - name: request_id
      value: "{{ request_id }}"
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

Updates the parameters of a single Vm Cluster.

```sql
UPDATE google.oracledatabase.cloud_vm_clusters
SET 
data__backupOdbSubnet = '{{ backupOdbSubnet }}',
data__backupSubnetCidr = '{{ backupSubnetCidr }}',
data__cidr = '{{ cidr }}',
data__displayName = '{{ displayName }}',
data__exadataInfrastructure = '{{ exadataInfrastructure }}',
data__exascaleDbStorageVault = '{{ exascaleDbStorageVault }}',
data__identityConnectorDisabled = {{ identityConnectorDisabled }},
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__network = '{{ network }}',
data__odbDnsZone = '{{ odbDnsZone }}',
data__odbNetwork = '{{ odbNetwork }}',
data__odbSubnet = '{{ odbSubnet }}',
data__properties = '{{ properties }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND cloud_vm_clusters_id = '{{ cloud_vm_clusters_id }}' --required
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

Deletes a single VM Cluster.

```sql
DELETE FROM google.oracledatabase.cloud_vm_clusters
WHERE locations_id = '{{ locations_id }}' --required
AND cloud_vm_clusters_id = '{{ cloud_vm_clusters_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="disable_identity_connector"
    values={[
        { label: 'disable_identity_connector', value: 'disable_identity_connector' },
        { label: 'enable_identity_connector', value: 'enable_identity_connector' }
    ]}
>
<TabItem value="disable_identity_connector">

Disables the Workload Identity Connector for a Cloud VM Cluster.

```sql
EXEC google.oracledatabase.cloud_vm_clusters.disable_identity_connector 
@locationsId='{{ locationsId }}' --required, 
@cloudVmClustersId='{{ cloudVmClustersId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="enable_identity_connector">

Enables the Workload Identity Connector for a Cloud VM Cluster.

```sql
EXEC google.oracledatabase.cloud_vm_clusters.enable_identity_connector 
@locationsId='{{ locationsId }}' --required, 
@cloudVmClustersId='{{ cloudVmClustersId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
